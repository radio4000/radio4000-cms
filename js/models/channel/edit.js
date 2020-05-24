import ModelEdit from '../model/edit.js'

class ChannelEdit extends ModelEdit {
	beforeConnectedCallback = () => {
		this.setAttribute('model-type', 'channels')
	}
}

/* here as example; how to define a custom-element web component */
customElements.define('channel-edit', ChannelEdit)

export default ChannelEdit
