import FormModel from '../model/form.js'

class FormChannel extends FormModel {
}

/* here as example; how to define a custom-element web component */
customElements.define('form-channel', FormChannel)

export default FormChannel
