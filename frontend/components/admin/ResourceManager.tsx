"use client";

import { startTransition, useEffect, useState } from "react";

import { adminRequest, uploadAsset } from "@/lib/api";
import { getStoredToken } from "@/lib/auth";

type Primitive = string | number | boolean | null;

type ResourceRecord = {
  id?: number;
};

type FieldConfig<T extends ResourceRecord> = {
  name: Extract<keyof T, string>;
  label: string;
  type?: "text" | "textarea" | "number" | "checkbox" | "datetime-local" | "select" | "file";
  uploadCategory?: string;
  options?: Array<{ label: string; value: string }>;
};

type ResourceManagerProps<T extends ResourceRecord> = {
  title: string;
  description: string;
  resourcePath: string;
  fallbackItems: T[];
  emptyItem: T;
  fields: FieldConfig<T>[];
  itemLabel: (item: T) => string;
};

export function ResourceManager<T extends ResourceRecord>({
  title,
  description,
  resourcePath,
  fallbackItems,
  emptyItem,
  fields,
  itemLabel,
}: ResourceManagerProps<T>) {
  const [items, setItems] = useState<T[]>(fallbackItems);
  const [form, setForm] = useState<T>(emptyItem);
  const [message, setMessage] = useState<string>("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const token = getStoredToken();
    if (!token) {
      return;
    }
    try {
      const nextItems = (await adminRequest<T[]>(resourcePath, token)) ?? fallbackItems;
      startTransition(() => {
        setItems(nextItems);
      });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "加载失败");
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resourcePath]);

  const reset = () => {
    setForm({ ...emptyItem });
    setMessage("");
  };

  const save = async () => {
    const token = getStoredToken();
    if (!token) {
      return;
    }
    setBusy(true);
    try {
      const payload = Object.fromEntries(
        Object.entries(form).map(([key, value]) => {
          const field = fields.find((entry) => entry.name === key);
          if (
            (field?.type === "datetime-local" || field?.type === "file") &&
            typeof value === "string" &&
            value === ""
          ) {
            return [key, null];
          }
          return [key, value];
        }),
      );
      const isExisting = Boolean(form.id && form.id > 0);
      const path = isExisting ? `${resourcePath}/${form.id}` : resourcePath;
      const method = isExisting ? "PUT" : "POST";
      await adminRequest(path, token, {
        method,
        body: JSON.stringify(payload),
      });
      setMessage("保存成功");
      reset();
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "保存失败");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!form.id || form.id <= 0) {
      return;
    }
    const token = getStoredToken();
    if (!token) {
      return;
    }
    setBusy(true);
    try {
      await adminRequest(`${resourcePath}/${form.id}`, token, { method: "DELETE" });
      setMessage("已删除");
      reset();
      await load();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "删除失败");
    } finally {
      setBusy(false);
    }
  };

  const handleUpload = async (field: FieldConfig<T>, file: File) => {
    const token = getStoredToken();
    if (!token || !field.uploadCategory) {
      return;
    }
    setBusy(true);
    try {
      const response = await uploadAsset(token, field.uploadCategory, file);
      if (response) {
        setForm((current) => ({ ...current, [field.name]: response.url } as T));
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "上传失败");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel-header">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <button className="admin-action" onClick={reset} type="button">
          新建
        </button>
      </div>
      <div className="admin-workspace">
        <div className="admin-list">
          {items.map((item) => (
            <button
              className={`admin-list-item ${form.id === item.id ? "is-active" : ""}`}
              key={item.id ?? itemLabel(item)}
              onClick={() => setForm(item)}
              type="button"
            >
              <strong>{itemLabel(item)}</strong>
              {"status" in item && <span>{String(item.status ?? "")}</span>}
            </button>
          ))}
        </div>
        <div className="admin-form">
          {fields.map((field) => {
            const value = form[field.name];
            if (field.type === "textarea") {
              return (
                <label className="admin-field" key={field.name}>
                  <span>{field.label}</span>
                  <textarea
                    className="admin-textarea"
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: event.target.value } as T))
                    }
                    rows={5}
                    value={String(value ?? "")}
                  />
                </label>
              );
            }
            if (field.type === "checkbox") {
              return (
                <label className="admin-checkbox" key={field.name}>
                  <input
                    checked={Boolean(value)}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: event.target.checked } as T))
                    }
                    type="checkbox"
                  />
                  <span>{field.label}</span>
                </label>
              );
            }
            if (field.type === "select") {
              return (
                <label className="admin-field" key={field.name}>
                  <span>{field.label}</span>
                  <select
                    className="admin-input"
                    onChange={(event) =>
                      setForm((current) => ({ ...current, [field.name]: event.target.value } as T))
                    }
                    value={String(value ?? "")}
                  >
                    {field.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              );
            }
            if (field.type === "file") {
              return (
                <label className="admin-field" key={field.name}>
                  <span>{field.label}</span>
                  <input
                    className="admin-input"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) {
                        void handleUpload(field, file);
                      }
                    }}
                    type="file"
                  />
                  <small>{String(value ?? "未上传")}</small>
                </label>
              );
            }
            return (
              <label className="admin-field" key={field.name}>
                <span>{field.label}</span>
                <input
                  className="admin-input"
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      [field.name]:
                        field.type === "number"
                          ? Number(event.target.value)
                          : event.target.value,
                    }) as T)
                  }
                  type={field.type ?? "text"}
                  value={field.type === "number" ? Number(value ?? 0) : String(value ?? "")}
                />
              </label>
            );
          })}
          {message && <p className="admin-message">{message}</p>}
          <div className="admin-actions">
            <button className="admin-action is-solid" disabled={busy} onClick={() => void save()} type="button">
              {busy ? "处理中..." : "保存"}
            </button>
            <button className="admin-action" disabled={busy || !form.id} onClick={() => void remove()} type="button">
              删除
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
