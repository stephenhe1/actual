# UI Coverage (Progress: 26/28)
Legend: [ ] not yet tested  -  [x] test written and passing  -  [~] intentionally skipped (reason)

## Management App (no budget open)
- [x] Config-server page (`/config-server`) - "Where's the server?" setup dialog; OK, Use current domain, Don't use a server, Create test file buttons
- [x] Config-server: URL validation - URL input accepts text
- [x] Config-server: Create test file - Clicking creates demo budget and navigates to /budget
- [x] Config-server: unknown route redirect - Visiting unknown URL redirects to config-server
- [~] Bootstrap page (`/bootstrap`) - Redirects to /config-server in no-server mode (unreachable in test env)
- [~] Login page (`/login`) - Redirects to /config-server in no-server mode (unreachable in test env)

## Budget Page
- [x] Budget page (`/budget`) - Budget table visible
- [x] Budget page: Category groups - "Usual Expenses", "Bills", "Income" groups shown via row testid
- [x] Budget page: Categories - Food, Restaurants, Entertainment, Clothing via category-name testid
- [x] Budget page: Month summary cards - budget-summary with Available funds, Budgeted
- [x] Budget page: Selected month indicator - selected-budget-month shows Jan 2017
- [x] Budget page: Multiple months in view - December, January visible
- [x] Budget page: Add group button - present; creates new group input on click
- [x] Budget page: Budget name in sidebar - "Test Budget"
- [x] Budget page: To Budget / Overbudgeted summary
- [x] Budget page: budget-totals header with "Category" label
- [x] Budget page: Group subtotals and category amounts

## Accounts
- [x] All Accounts page (`/accounts`) - Title, balance, transaction list, Add New, Filter
- [x] Individual Account page (`/accounts/:id`) - Bank of America: name, balance, Import/Add New/Filter
- [x] Add account flow - "Add account" → options: Create local / Set up bank sync
- [x] Add New transaction - Add New opens form row with add-button testid
- [x] Transaction filter - Filter button opens filter panel
- [x] Account navigation - Navigate between accounts from sidebar
- [x] Sidebar accounts listing - On budget, Off budget sections; account names; all-accounts balance testid

## Reports
- [x] Reports dashboard page (`/reports/:dashboardId`) - "Main" dashboard, Add/Edit widgets, Net Worth, Cash Flow, Income
- [x] Reports: Navigate back to budget from Reports page

## Schedules
- [x] Schedules page (`/schedules`) - Column headers, pre-existing schedules (Internet bill, Phone bills)
- [x] Schedules page: Status badges - Missed, Due, Upcoming status labels
- [x] Schedules page: Find schedules, Add new schedule, Change upcoming length buttons
- [x] Schedules page: Payee and Account columns
- [x] Schedules page: Add new schedule opens form/dialog

## Payees
- [x] Payees page (`/payees`) - Payee list: Dominion Power, Fast Internet, Kroger; Create rule text
- [x] Payees page: Show unused payees button
- [x] Payees page: "No payees selected" default state
- [x] Payees page: Associated rules count
- [x] Payees page: Transfer payees
- [x] Payees page: Category learning settings link

## Rules
- [x] Rules page (`/rules`) - Title, description, existing rules, Edit buttons, Create new rule
- [x] Rules page: Rule conditions shown (payee/date/amount)
- [x] Rules page: link schedule annotations
- [x] Rules page: Edit button opens rule editor dialog with conditions
- [x] Rules page: Create new rule button opens editor
- [x] Rules page: Learn more link

## Settings
- [x] Settings page (`/settings`) - Title, description, client/server versions
- [x] Settings: Theme section - System default, Light, Dark theme buttons; theme switching
- [x] Settings: Formatting section - Numbers, Dates, example format
- [x] Settings: Export data button
- [x] Settings: Show advanced settings text
- [x] Settings: Budget type section - envelope/tracking toggle
- [x] Settings: Encryption section - Enable encryption button
- [x] Settings: "You're up to date!" update status

## Bank Sync
- [x] Bank sync page (`/bank-sync`) - Title, Providers, Set up button (disabled without server), Link account buttons
- [x] Bank sync: All accounts listed - Bank of America, Ally Savings, Vanguard 401k
- [x] Bank sync: Server required message
- [x] Bank sync: Set up button is disabled without server

## Tags
- [x] Tags page (`/tags`) - Title, description, Add New button, empty "No Tags" state
- [x] Tags: Table column headers (Tag, Description)
- [x] Tags: Add New creates form with "New tag" input

## Navigation & Sidebar
- [x] Sidebar navigation - Budget/Reports/Schedules links visible
- [x] More menu - Expands to show Payees, Rules, Bank Sync, Tags, Settings
- [x] Help menu - Documentation, Community support, Keyboard shortcuts
- [x] No server indicator in sidebar
- [x] Clicking navigation links changes route
