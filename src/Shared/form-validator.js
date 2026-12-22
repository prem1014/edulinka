const _isValidEmail = (email) => {
    var re = /\S+@\S+\.\S+/;
    return re.test(email);
}

export const checkValidation = (value, rules, label) => {
let isValid = true;
let message = '';
value = value.toString();

if (rules && rules.required) {
    isValid = value.trim() !== '' && isValid;
    message = isValid ? '' : `${label} is required`;
}

if (rules && rules.min) {
    isValid = value.length >= rules.min && isValid;
    message = message ? message: isValid ? '' : `${label} should be ${rules.min} digit number`;
}

if (rules && rules.max) {
    isValid = value.length <= rules.max && isValid;
    message = message ? message: isValid ? '' : `${label} should be ${rules.max} digit number`;
}

if (rules && rules.email) {
    isValid = _isValidEmail(value) && isValid;
    message = message ? message: isValid ? '' : 'Please enter correct email id';
}

return { valid: isValid, message: message }
}

export const checkFormValidity = (formElements) => {
let isValid = true;

for (let inputIdentifier in formElements) {
    isValid = formElements[inputIdentifier].valid && isValid;
}

return isValid;
}