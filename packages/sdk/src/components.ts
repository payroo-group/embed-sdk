export enum Components {
  PAYRUN_LIST = "list_payruns",
  VIEW_PAYRUN = "view_payrun",
  FILE_PAYRUN = "file_payrun",
  CREATE_PAYRUN = "create_payrun",
  EMPLOYEE_LIST = "list_employees",
  VIEW_EMPLOYEE = "view_employee",
  CREATE_EMPLOYEE = "create_employee",
  ONBOARD_EMPLOYEE = "onboard_employee",
  VIEW_REPORT = "view_report",
  PAYROLL_SETTINGS = "payroll_settings",
  HOLIDAYS_SETTINGS = "holidays_settings",
  PAYSLIPS_SETTINGS = "payslips_settings",
  ATO_SETTINGS = "ato_settings",
  PAYMENT_SETTINGS = "payment_settings",
  CHART_OF_ACCOUNTS_SETTINGS = "accounts_settings",
  SUPER_SETTINGS = "super",
  SUPER_FUND_SETTINGS = "super_fund_settings",
  BANK_ACCOUNT_SETTINGS = "bank_account_settings",
  TEAM_CALENDAR = "team_calendar",
  EMPLOYEE_CALENDAR = "employee_calendar",
  PAYMENT_LIST = "list_payments",
  VIEW_PAYMENT = "view_payment",
  TIMESHEET_LIST = "list_timesheets",
  TIMESHEET_REQUESTS = "list_timesheet_requests",
  VIEW_TIMESHEET = "view_timesheet",
  CREATE_TIMESHEET = "create_timesheet",
  SUPER_BATCHES = "list_super_batches",
  VIEW_SUPER_BATCH = "view_super_batch",
  CREATE_SUPER_BATCH = "create_super_batch",
  LEAVE_REQUESTS = "list_leave_requests",
  VIEW_LEAVE_REQUEST = "view_leave_request",
  CREATE_LEAVE_REQUEST = "create_leave_request",
  EXPENSE_CLAIMS = "list_expense_claims",
  VIEW_EXPENSE_CLAIM = "view_expense_claim",
  CREATE_EXPENSE_CLAIM = "create_expense_claim",
}

export type ListPayrunsOptions = {
  /**
   * If true, displays a summary of the payrun statistics at the top of the payrun list.
   */
  showStatSummary?: boolean;
  /**
   * Whether to display a button for creating a new payrun in the list UI.
   * @default false
   */
  showCreateButton?: boolean;
  /**
   * If true, clicking a payrun opens it in the current window; otherwise, it may open in a new tab or modal.
   * @default false
   */
  viewPayrun?: boolean;
  /**
   * If true, displays a filter bar allowing users to filter payruns by status, schedule, and date range.
   * If false, filtering can be controlled via the `status`, `schedule`, `startDate`, and `endDate` properties.
   * @default false
   */
  showFilter?: boolean;
  /**
   * Filters the payrun list by schedule type.
   * Accepted values: "Weekly", "Fortnightly", "Monthly", "Quarterly", "Unscheduled".
   */
  schedule?: "Weekly" | "Fortnightly" | "Monthly" | "Quarterly" | "Unscheduled";
  /**
   * Filters the payrun list by status.
   * Accepted values: "Filed", "Published", "Unpublished", "Failed", "Paid".
   */
  status?: "Filed" | "Published" | "Unpublished" | "Failed" | "Paid";
  /**
   * Filters payruns to those with a start date on or after this date (inclusive).
   * Format: "YYYY-MM-DD" (e.g., "2021-07-01").
   */
  startDate?: string;
  /**
   * Filters payruns to those with an end date on or before this date (inclusive).
   * Format: "YYYY-MM-DD" (e.g., "2022-06-30").
   */
  endDate?: string;
};

export type ViewPayrunOptions = {
  /**
   * The unique identifier of the payrun to view.
   * This is required to fetch and display the specific payrun details.
   */
  id: string;
  /**
   * If true, allows the user to file the payrun.
   * @default false
   */
  allowFile?: boolean;
  /**
   * If true, allows the user to edit the payrun.
   * @default false
   */
  allowEdit?: boolean;
};

export type FilePayrunOptions = {
  /**
   * The unique identifier of the payrun to view.
   * This is required to fetch and display the specific payrun details.
   */
  id: string;
  /**
   * If true, allows the user to edit the payrun before filing.
   * This setting will allow the user to move the payrun to unpublished state
   * @default false
   */
  allowEdit?: boolean;
};

export type CreatePayrunOptions = {};

export type EmployeeListOptions = {
  /**
   * If true, shows a filter bar for employees.
   */
  showFilter?: boolean;
  /**
   * Pre-filter employees by status.
   */
  status?: "Active" | "Inactive" | "Terminated";
};

export type ViewEmployeeOptions = {
  /**
   * The unique identifier of the employee to view.
   */
  id: string;
};

export type CreateEmployeeOptions = {};

export type OnboardEmployeeOptions = {
  /**
   * The unique identifier of the employee to onboard.
   */
  id: string;
};

export type ViewReportOptions = {
  /**
   * The report type to view.
   */
  reportType: "summary" | "super" | "leaves" | "finalisations" | "variance";
  /**
   * Optional date range for the report.
   */
  startDate?: string;
  endDate?: string;
};

export type PayrollSettingsOptions = {
  /**
   * If true, allows editing payroll settings.
   */
  allowEdit?: boolean;
};

export type HolidaysSettingsOptions = {
  /**
   * If true, allows editing holiday settings.
   */
  allowEdit?: boolean;
};

export type PayslipsSettingsOptions = {
  /**
   * If true, allows editing holiday settings.
   */
  allowEdit?: boolean;
};

export type ATOSettingsOptions = {
  /**
   * If true, allows editing ato settings.
   */
  allowEdit?: boolean;
};

export type PaymentSettingsOptions = {
  /**
   * If true, allows editing payment settings.
   */
  allowEdit?: boolean;
};

export type ChartOfAccountsSettingsOptions = {
  /**
   * If true, allows editing chart of accounts settings.
   */
  allowEdit?: boolean;
};

export type SuperSettingsOptions = {
  /**
   * If true, allows editing super settings.
   */
  allowEdit?: boolean;
};

export type SuperFundSettingsOptions = {
  /**
   * If true, allows editing super settings.
   */
  allowEdit?: boolean;
};

export type BankAccountSettingsOptions = {
  /**
   * If true, allows editing bank account settings.
   */
  allowEdit?: boolean;
};

export type TeamCalendarOptions = {
  /**
   * Calendar month to show
   * Format: "YYYY-MM" (e.g., "2025-09").
   * If not provided, defaults to the current month.
   */
  month: string;
  /**
   * If true, allows changing the month being viewed.
   */
  allowMonthChange?: boolean;
  /**
   * If true, shows team members' leave and availability.
   */
  showTeamLeaves?: boolean;
  /**
   * If true, shows public holidays on the calendar.
   */
  showHolidays?: boolean;
  /**
   * If true, shows a filter bar leave types.
   */
  showFilter?: boolean;
  /**
   * If true, shows a search bar to search for team members.
   */
  showSearch?: boolean;
};

export type EmployeeCalendarOptions = {
  /**
   * Calendar year to show
   * Format: "YYYY" (e.g., "2025").
   * If not provided, defaults to the current year.
   */
  year: string;
  /**
   * If true, allows changing the year being viewed.
   */
  allowYearChange?: boolean;
  /**
   * If true, shows the employee's leave and availability.
   */
  showLeaves?: boolean;
};

export type ListTimesheetsOptions = {
  /**
   * If true, shows a filter bar for timesheets.
   */
  showFilter?: boolean;
};

export type ViewTimesheetOptions = {
  /**
   * The unique identifier of the timesheet to view.
   */
  id: string;
};

export type ListTimesheetRequestsOptions = {
  /**
   * If true, shows a filter bar for timesheet requests.
   */
  showFilter?: boolean;
};

export type ListPaymentsOptions = {
  /**
   * If true, shows a filter bar for payments.
   */
  showFilter?: boolean;
};

export type ViewPaymentOptions = {
  /**
   * The unique identifier of the payment to view.
   */
  id: string;
};

export type CreateSuperBatchOptions = {};

export type ComponentSchemaMap = {
  [Components.PAYRUN_LIST]: ListPayrunsOptions;
  [Components.VIEW_PAYRUN]: ViewPayrunOptions;
  [Components.FILE_PAYRUN]: FilePayrunOptions;
  [Components.CREATE_PAYRUN]: CreatePayrunOptions;
  [Components.EMPLOYEE_LIST]: EmployeeListOptions;
  [Components.VIEW_EMPLOYEE]: ViewEmployeeOptions;
  [Components.CREATE_EMPLOYEE]: CreateEmployeeOptions;
  [Components.ONBOARD_EMPLOYEE]: OnboardEmployeeOptions;
  [Components.VIEW_REPORT]: ViewReportOptions;
  [Components.PAYROLL_SETTINGS]: PayrollSettingsOptions;
  [Components.HOLIDAYS_SETTINGS]: HolidaysSettingsOptions;
  [Components.PAYSLIPS_SETTINGS]: PayslipsSettingsOptions;
  [Components.ATO_SETTINGS]: ATOSettingsOptions;
  [Components.PAYMENT_SETTINGS]: PaymentSettingsOptions;
  [Components.CHART_OF_ACCOUNTS_SETTINGS]: ChartOfAccountsSettingsOptions;
  [Components.SUPER_SETTINGS]: SuperSettingsOptions;
  [Components.SUPER_FUND_SETTINGS]: SuperFundSettingsOptions;
  [Components.BANK_ACCOUNT_SETTINGS]: BankAccountSettingsOptions;
  [Components.TEAM_CALENDAR]: TeamCalendarOptions;
  [Components.EMPLOYEE_CALENDAR]: EmployeeCalendarOptions;
  [Components.TIMESHEET_LIST]: ListTimesheetsOptions;
  [Components.VIEW_TIMESHEET]: ViewTimesheetOptions;
  [Components.TIMESHEET_REQUESTS]: ListTimesheetRequestsOptions;
  [Components.PAYMENT_LIST]: ListPaymentsOptions;
  [Components.VIEW_PAYMENT]: ViewPaymentOptions;
  [Components.CREATE_SUPER_BATCH]: CreateSuperBatchOptions;
};
