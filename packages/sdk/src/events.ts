export enum Events {
  // General events
  COMPONENT_READY = "embed.ready",
  COMPONENT_CLOSED = "embed.closed",
  COMPONENT_RESIZE = "layout.resize",
  SESSION_EXPIRED = "session.expired",

  // Payrun events
  PAYRUN_CREATED = "payrun.created",
  PAYRUN_UPDATED = "payrun.updated",
  PAYRUN_PUBLISHED = "payrun.published",
  PAYRUN_FILED = "payrun.filed",
  PAYRUN_OPENED = "payrun.opened",

  // Employee events
  EMPLOYEE_CREATED = "employee.created",
  EMPLOYEE_UPDATED = "employee.updated",
  EMPLOYEE_DELETED = "employee.deleted",
  EMPLOYEE_TERMINATED = "employee.viewed",
  EMPLOYEE_OPENED = "employee.opened",

  // Timesheet events
  TIMESHEET_CREATED = "timesheet.created",

  // Super events
  SUPERBATCH_CREATED = "superbatch.created",

  // Leave events
  LEAVE_REQUEST_SUBMITTED = "leave.request_submitted",
  LEAVE_REQUEST_APPROVED = "leave.request_approved",

  // Expense events
  EXPENSE_CLAIM_SUBMITTED = "expense.claim_submitted",
  EXPENSE_CLAIM_APPROVED = "expense.claim_approved",

  // Report events
  REPORT_GENERATED = "report.generated",
}

