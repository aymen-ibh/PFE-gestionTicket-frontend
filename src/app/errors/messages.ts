import { ERROR_LOGIN, ERROR_REGISTER, SUCCESS_LOGIN, SUCCESS_REGISTER,SUCCESS_ADD_TICKET, SUCCESS_ASSIGN_RESSOURCE, SUCCESS_ADD_PROJECT, TICKET_STATUS_CHANGED, SUCC_SEND_RESET_LINK, SUCC_RESET } from "./constants";

export const messages = new Map([
  [SUCCESS_LOGIN, "Welcome!"],
  [ERROR_LOGIN, "Bad credentials"],
  [SUCCESS_REGISTER, "Your account has been successfuly registered"],
  [ERROR_REGISTER, "An error has occurred while registering an account. Please try again later"],
  [SUCC_SEND_RESET_LINK, "Reset Link is sent successfully. Check your mail"],
  [SUCC_RESET, "Password is successfully reset"],
  [SUCCESS_ADD_TICKET, "Ticket added succesfully!"],
  [SUCCESS_ADD_PROJECT, "Project added successfully!"],
  [SUCCESS_ASSIGN_RESSOURCE, "Ressource assigned Successfully"],
  [TICKET_STATUS_CHANGED, "Ticket status changed successfully"]
])
