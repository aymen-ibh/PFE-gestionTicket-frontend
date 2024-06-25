import { CustomToastServiceService } from "../service/custom-toast-service.service";
import { ERROR_LOGIN, SUCCESS_ADD_PROJECT, SUCCESS_ADD_TICKET, SUCCESS_ASSIGN_RESSOURCE, SUCC_RESET, SUCC_SEND_RESET_LINK, TICKET_STATUS_CHANGED } from "./constants";
import { messages } from "./messages";

export class MessageHandle {

  static handleAuthenticationHttpError(customToastService: CustomToastServiceService) {
    //customToastService.error(Messages.get(ERROR_LOGIN)??"");
  }

  static handleSuccSendResetLink(customToastService: CustomToastServiceService){
    customToastService.success(messages.get(SUCC_SEND_RESET_LINK) ?? "");
  }
  static handleSuccResetPassword(customToastService: CustomToastServiceService){
    customToastService.success(messages.get(SUCC_RESET) ?? "");
  }

  static handleSuccAddTicket(customToastService: CustomToastServiceService) {
    console.log('work')
    customToastService.success(messages.get(SUCCESS_ADD_TICKET) ?? "");
  }

  static handleSuccAddProject(customToastService: CustomToastServiceService) {
    customToastService.success(messages.get(SUCCESS_ADD_PROJECT) ?? "");
  }

  static handleSuccAssignRessource(customToastService: CustomToastServiceService) {
    customToastService.success(messages.get(SUCCESS_ASSIGN_RESSOURCE) ?? "");
  }

  static handleSuccTicketsStatusChanged(customToastService: CustomToastServiceService) {
    customToastService.success(messages.get(TICKET_STATUS_CHANGED) ?? "");
  }
}
