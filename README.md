# FixNear

## Backend and PostgreSQL (Windows)

PostgreSQL was detected at `127.0.0.1:5432`. The backend uses environment
variables from `backend/.env`; never commit that file or share its password.

1. In PowerShell, go to the backend folder and create your private environment
   file:

   ```powershell
   Set-Location D:\FixNear\backend
   Copy-Item .env.example .env
   ```

2. Edit `backend/.env` and set `DB_NAME`, `DB_USER`, and `DB_PASSWORD` to the
   database name and PostgreSQL role/password you choose. Keep the detected
   host and port unless your PostgreSQL configuration differs.

3. Create the database, entering your password when prompted:

   ```powershell
   & 'C:\Program Files\PostgreSQL\19\bin\createdb.exe' -W -h 127.0.0.1 -p 5432 -U YOUR_POSTGRESQL_USERNAME YOUR_DATABASE_NAME
   ```

4. Apply the schema to that database:

   ```powershell
   & 'C:\Program Files\PostgreSQL\19\bin\psql.exe' -W -h 127.0.0.1 -p 5432 -U YOUR_POSTGRESQL_USERNAME -d YOUR_DATABASE_NAME -f .\db\schema.sql
   ```

5. Start the API:

   ```powershell
   npm install
   npm start
   ```

6. Import `postman/FixNear API.postman_collection.json` into Postman and send:

   - `GET http://localhost:8000/api/health` — Express server check.
   - `GET http://localhost:8000/api/db/health` — runs `SELECT 1` against
     PostgreSQL. No headers or request body are required. A successful response
     includes `{"status":"ok","database":"connected"}`.

The initial schema in `backend/db/schema.sql` models users, categories, reports,
attachments, comments, and resolution updates. Since a detailed project report
was not present in the workspace, its optional fields and status values are a
conservative starting point. The current student endpoints remain in-memory;
this setup does not add FixNear entity CRUD endpoints or change authentication.