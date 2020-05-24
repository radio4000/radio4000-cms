import ModelCreate from '../model/create.js'

class ChannelCreate extends ModelCreate {
	beforeConnectedCallback = () => {
		this.setAttribute('model-type', 'channels')
	}
}

customElements.define('channel-create', ChannelCreate)

export default ChannelCreate
