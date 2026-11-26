class SearchForm extends HTMLElement{constructor(){super();this.input=this.querySelector('input[type="search"]');this.resetButton=this.querySelector('button[type="reset"]');if(this.input){if(this.input.form){this.input.form.addEventListener('reset',this.onFormReset.bind(this))}
this.input.addEventListener('input',theme.utils.debounce((event)=>{this.onChange(event)},300).bind(this))}}
toggleResetButton(){const resetIsHidden=this.resetButton.classList.contains('hidden');if(this.input.value.length>0&&resetIsHidden){this.resetButton.classList.remove('hidden')}else if(this.input.value.length===0&&!resetIsHidden){this.resetButton.classList.add('hidden')}}
onChange(){this.toggleResetButton()}
shouldResetForm(){return!document.querySelector('[aria-selected="true"] a')}
onFormReset(event){event.preventDefault();if(this.shouldResetForm()){this.input.value='';this.input.focus();this.toggleResetButton()}}}
if(!customElements.get('search-form'))customElements.define('search-form',SearchForm)