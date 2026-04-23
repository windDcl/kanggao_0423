"use client";

import { useEffect, useState } from "react";

import { adminRequest, uploadAsset } from "@/lib/api";
import { getStoredToken } from "@/lib/auth";

type Primitive = string | number | boolean | null;

type SingletonRecord = {
  id?: number;
};

type FieldConfig<T extends SingletonRecord> = {
  name: Extract<keyof T, string>;
  label: string;
  type?: "text" | "textarea" | "file";
  uploadCategory?: string;
};

type SingletonManagerProps<T extends SingletonRecord> = {
  title: string;
  description: string;
  path: string;
  fallback: T;
  fields: FieldConfig<T>[];
};

export function SingletonManager<T extends SingletonRecord>({
  title,
  description,
  path,
  fallback,
  fields,
}: SingletonManagerProps<T>) {
  const [form, setForm] = useState<T>(fallback);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      return;
    }
    void adminRequest<T>(path, token)
      .then((data) => {
        if (data) {
          setForm(data);
        }
      })
      .catch(() => setForm(fallback));
  }, [fallback, path]);

  const save = async () => {
    const token = getStoredToken();
    if (!token) {
      return;
    }
    setBusy(true);
    try {
      const response = await adminRequest<T>(path, token, {
        method: "PUT",
        body: JSON.stringify(form),
      });
      if (response) {
      setForm(response);
      }
      setMessage("保存成功");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "保存失败");
    } finally {
      setBusy(false);
    }
  };

  const handleUpload = async (field: FieldConfig<T>, file: File) => {
    const token = getStoredToken();
    if (!token || !field.uploadCategory) {
      return;
    }
    const response = await uploadAsset(token, field.uploadCategory, file);
    if (response) {
      setForm((current) => ({ ...current, [field.name]: response.url } as T));
    }
  };

  return (
    <section className="admin-panel">
      <div className="admin-panel-header">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <div className="admin-form is-single">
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
                  rows={7}
                  value={String(value ?? "")}
                />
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
                  setForm((current) => ({ ...current, [field.name]: event.target.value } as T))
                }
                type="text"
                value={String(value ?? "")}
              />
            </label>
          );
        })}
        {message && <p className="admin-message">{message}</p>}
        <div className="admin-actions">
          <button className="admin-action is-solid" disabled={busy} onClick={() => void save()} type="button">
            {busy ? "处理中..." : "保存"}
          </button>
        </div>
      </div>
    </section>
  );
}
