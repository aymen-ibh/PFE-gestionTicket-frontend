import { AbstractControl, ValidatorFn } from "@angular/forms";

export class CustomValidators {

  static dateLessThan(startDateField: string, endDateField: string): ValidatorFn {
    return (form: AbstractControl): { [key: string]: any} | null => {
      const startDate = form.get(startDateField)?.value;
    const endDate = form.get(endDateField)?.value;

    if (startDate && endDate && startDate >= endDate) {
      return { 'dateInvalid': true };
    }
    return null;
  };
}

}
