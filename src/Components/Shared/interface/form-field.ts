interface IValidation {
    required?: boolean;
    maxLength?: number;
    minLength?: number;
    email?: boolean;
    mobile?: true;
    message?: string;
}

interface IFormField {
    type: string;
    name: string;
    value: string;
    validation?: IValidation;
    readonly?: boolean;
    disabled?: boolean;
    valid: boolean;
    touched: boolean;
    label?: string;
    placeholder?: string;
    options?: Array<any>
}

export interface IFormFieldDate {
    type: string;
    name: string;
    value: Date;
    validation?: IValidation;
    readonly?: boolean;
    disabled?: boolean;
    valid: boolean;
    touched: boolean;
    label?: string;
}

export default IFormField;