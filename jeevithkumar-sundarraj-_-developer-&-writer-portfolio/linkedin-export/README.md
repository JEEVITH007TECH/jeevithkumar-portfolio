# LinkedIn Data Export Folder

Place your exported LinkedIn CSV files here:

1. `Positions.csv` (`Company Name`, `Title`, `Description`, `Location`, `Started On`, `Finished On`)
2. `Certifications.csv` (`Name`, `Url`, `Authority`, `Started On`, `Finished On`, `License Number`)

Pushing updated CSV files to `main` triggers `.github/workflows/sync-portfolio.yml` to regenerate `portfolio-data.json`.
