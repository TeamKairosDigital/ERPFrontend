import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export class LoginForm {
    form: FormGroup;

    constructor(private fb: FormBuilder) {
        this.form = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required]]
            });
            this.form.addControl('remember', this.fb.control(false));
    }
}
