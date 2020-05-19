import '//cdn.jsdelivr.net/npm/radio4000-player'

class Radio4000PlayerContainer extends HTMLElement {
	constructor() {
		super()
	}
	connectedCallback() {
		this.render()
	}

	handleDeck = event => {
		this.setAttribute('size', 'deck')
	}

	handleSmall = event => {
		this.setAttribute('size', 'small')
	}

	render() {
		const $player = document.createElement('radio4000-player')
		$player.channelSlug = 'ko002'

		const $buttonDeck = document.createElement('button')
		$buttonDeck.innerText = 'Deck'
		$buttonDeck.onclick = this.handleDeck

		const $buttonSmall = document.createElement('button')
		$buttonSmall.innerText = 'Small'
		$buttonSmall.onclick = this.handleSmall

		this.append($buttonDeck)
		this.append($buttonSmall)
		this.append($player)
	}
}

customElements.define('radio4000-player-container', Radio4000PlayerContainer)

export default Radio4000PlayerContainer
