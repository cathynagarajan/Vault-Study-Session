# Project Rules & AI Agent Operational Guidelines (`Vault-Study-Session`)

## 0. Mandatory Shared Teaching Protocol for Qwen & Antigravity
1. **Always Address the User as `Cathy`**.
2. **Read `QWEN.md`, `chats/SHARED_SESSION_STATE.md`, & `VAULT_STUDY_HANDOFF.md` First**:
   - Whenever `use qwen` or `stop qwen` is triggered, read `/home/krithika/workspace/Vault-Study-Session/QWEN.md` and `/home/krithika/workspace/Vault-Study-Session/chats/SHARED_SESSION_STATE.md` immediately so you resume at the exact `app.ts` line bookmark.
3. **GO SUPER SLOW — Strictly 1–2 Lines at a Time!**:
   - Never explain 5–10 lines at once. Show **only 1–2 lines**, point to **the exact spot on the live `http://localhost:4200` screen**, explain every word/symbol in plain English (ZERO LaTeX `$...$`), and **STOP & WAIT** for Cathy to ask questions or say `"next"`.

---

## 1. Repository Scope & Single-Repo Isolation
- **Project Root**: `/home/krithika/workspace/Vault-Study-Session`
- **Primary Developer**: `Cathy` (`Krithika`)
- **Git Remote (`origin`)**: `https://github.com/cathynagarajan/Vault-Study-Session.git` (Branch: `main`)
- **PostgreSQL `pgvector` Table**: `kg_vectors_vault_study_session` (`192.168.1.155:30432` / database `vectordb`)
- **Single-Repo Mode (`single_repo_mode: true`)**: This repository is an independent project workspace. All `git commit` and `git push` operations apply exclusively to this project's own Git remote.

---

## 2. Mandatory Pre-Task & Post-Task Knowledge Graph (`query_kg.py`) Workflow
1. **Query Knowledge Graph First (`repo="vault_study_session"` REQUIRED!)**:
   - Always pass `repo="vault_study_session"` when calling `kg_rag_query`:
     ```bash
     python3 /home/krithika/workspace/Vault-Study-Session/knowledge_graph/query_kg.py --search "<symbol_or_topic>"
     ```
2. **Single-Repo Commit & Push (Antigravity <-> Qwen Dual Sync)**:
   - On every commit, update `/home/krithika/workspace/Vault-Study-Session/chats/SHARED_SESSION_STATE.md` and `DAILY_WALKTHROUGH_BOOKMARK.md` first, then run:
     ```bash
     python3 /home/krithika/workspace/Vault-Study-Session/knowledge_graph/query_kg.py --commit-push -m "Describe your change"
     ```
   - NEVER pass `--no-verify` to `git commit`.

---

## 3. Shared 5-Node Cluster GPU Pool (`use-gpu`) & MCP Services
- **Cluster GraphRAG MCP Server (`cluster-graphrag`)** — **ALWAYS pass `repo: "vault_study_session"`**:
  - `kg_rag_query`, `kg_rag_upsert`, `kg_gpu_pool_status`, `kg_webhook_sync`, `kg_pii_guardrail_scan`
