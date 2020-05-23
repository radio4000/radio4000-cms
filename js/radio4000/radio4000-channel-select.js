import ListModels from '../lists/list-models.js'

/*
Example usage:
<radio4000-channel-select model-name="channels" limit="10" />
*/

export default class Radio4000ChannelSelect extends ListModels {
	onChange(event) {
		const id = event.target.options[event.target.selectedIndex].value
		const $r4p = document.querySelector('radio4000-player')
		$r4p.channelId = id
	}
	render() {
		if (!this.model || !this.model.length) return

		const select = document.createElement('select')

		this.model.forEach(item => {
			const option = document.createElement('option')
			option.innerText = item.title
			option.value = item.id
			select.appendChild(option)
		})

		select.onchange = this.onChange.bind(this)

		this.append(select)
	}
}

customElements.define('radio4000-channel-select', Radio4000ChannelSelect)
