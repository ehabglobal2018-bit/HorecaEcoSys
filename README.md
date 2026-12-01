# HorecaEcoSys — Website Starter

This is the first static website milestone for HorecaEcoSys.

## Included
- `index.html`: bilingual marketing website (English/Arabic).
- `portal-preview.html`: visual HR portal preview using sample data only.
- `assets/horecaecosys-logo-original.jpg`: the exact logo image uploaded by the project owner. It is copied unchanged.
- `styles.css`, `app.js`, `portal.css`, `portal.js`: styling and interactions.
- `.nojekyll`: GitHub Pages helper.

## Run locally
Open `index.html` in a modern browser. No build tools or paid software are required.

## Publish free with GitHub Pages
1. Create a new GitHub repository named `HorecaEcoSys`.
2. Upload all files and folders from this package to the repository root.
3. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. GitHub will show the published URL after deployment.

## Important product status
This milestone is a public website and static portal preview only. It does **not** include authentication, database, tenant isolation, live employee data, payroll processing, or secure file storage. Do not enter real employee information. Those features require a backend and security controls before production use.

## R18 preservation
The existing `HorecaSys_R18.html` is not modified or bundled into the public website. It must remain private until its code and data handling are reviewed for publication. Migration into HorecaEcoSys should be incremental, with the original R18 preserved as a rollback copy.

## Next engineering milestones
1. Create backend project and data model for companies, branches, employees and roles.
2. Implement authentication and server-side tenant isolation.
3. Port HR modules from R18 incrementally.
4. Implement separate Service Charge and Tips engines with company-specific setup.
5. Add tests for payroll, attendance, approvals, audit trail and security.
