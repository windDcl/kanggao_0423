# Development Workflow

## Repository layout

- `frontend/`: public website and CMS frontend
- `backend/`: API, auth, uploads, migrations, and seed data
- `docs/`: product, design, content, and operational documentation

## Branch strategy

- `main`: protected integration branch and release source
- `dev`: shared staging branch for integrated feature work
- `feature/<task-id>-<summary>`: scoped feature branches, ideally mapped to `docs/todo.md`

## Commit convention

Use Conventional Commits:

- `feat:`
- `fix:`
- `docs:`
- `refactor:`
- `style:`
- `test:`
- `chore:`

Examples:

- `feat(frontend): add team detail page`
- `feat(backend): implement insight publishing api`
- `docs(todo): mark phase 3 complete`

## Task traceability

- Every implementation branch should reference at least one top-level task or subtask from `docs/todo.md`.
- Cross-cutting changes should mention all affected task IDs in the PR description or merge note.
- When a task is actually completed, update its checkbox in `docs/todo.md` in the same branch.
