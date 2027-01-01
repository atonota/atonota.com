for (const lab of document.querySelectorAll<HTMLElement>('[data-guide-lab]')) {
  const form = lab.querySelector('form')!
  const locale = document.documentElement.lang
  const filter = form.querySelector<HTMLElement>('[data-count]')
  const rate = form.querySelector<HTMLElement>('#rate')
  const sum = form.querySelector<HTMLElement>('[data-sum]')
  const docs = form.querySelector<HTMLElement>('[data-docs]')
  const copy = form.querySelector<HTMLButtonElement>('[data-copy]')
  const note = form.querySelector<HTMLElement>('[data-copied]')
  const query = form.querySelector<HTMLInputElement>('[type=search]')
  const field = (name:string) => form.elements.namedItem(name) as HTMLInputElement
  const normalize = (text:string) => text.toLocaleLowerCase(locale).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i')
  const selected = () => [...form.querySelectorAll<HTMLInputElement>('input[type=radio]:checked')]
  const parcel = form.querySelector<HTMLElement>('[data-parcel]')
  function render(){
    const choices = selected()
    const key = choices.map(item=>item.value).join('')
    if (parcel) parcel.textContent=choices[0].parentElement!.textContent
    form.querySelectorAll<Element & {dataset:DOMStringMap}>('[data-when]').forEach(row=>{
      row.setAttribute('aria-hidden',String(!new RegExp('^'+row.dataset.when).test(key)))
    })
    form.querySelectorAll<HTMLElement>('[data-selection]').forEach(row=>{
      row.textContent=choices[Number(row.dataset.selection)].parentElement!.textContent
    })
    if (filter) {
      const term = normalize(query?.value.trim() || '')
      let count = 0
      form.querySelectorAll<HTMLElement>('[data-topic]').forEach(item=>{
        item.hidden = (key !== '0' && key !== item.dataset.topic) || !normalize(item.textContent+' '+item.dataset.keywords).includes(term)
        if (!item.hidden) count++
      })
      filter.textContent=count ? filter.dataset.count+': '+count : filter.dataset.empty!
    }
    if (rate && sum) {
      const a = field('count0'), b = field('count1')
      a.readOnly = field('lock').checked && a.value !== '' && a.validity.valid
      if (!a.readOnly) field('lock').checked = false
      const invalid = !a.validity.valid || !b.validity.valid
      const exceeds = !invalid && b.valueAsNumber > a.valueAsNumber
      const zero = a.valueAsNumber === 0
      a.setAttribute('aria-invalid',String(!a.validity.valid))
      b.setAttribute('aria-invalid',String(!b.validity.valid || exceeds))
      rate.textContent = invalid ? rate.dataset.invalid! : zero ? rate.dataset.zero! : exceeds ? rate.dataset.limit! :
        rate.dataset.result!.replace('{all}',a.value).replace('{again}',b.value)
      // The sum keeps its line when there is nothing to divide.
      const valid = !invalid && !zero && !exceeds
      sum.parentElement!.setAttribute('aria-hidden',String(!valid))
      sum.textContent = valid ? b.value+' ÷ '+a.value+' = '+(b.valueAsNumber/a.valueAsNumber).toLocaleString(locale,{style:'percent',maximumFractionDigits:2}) : '0'
    }
    if (docs) {
      const remaining = [...form.querySelectorAll<HTMLInputElement>('[name=doc]:not(:checked)')].map(item=>item.value)
      docs.textContent=remaining.length ? remaining.join(', ') : docs.dataset.done!
    }
    if (note) {
      note.textContent=''
      form.querySelectorAll<HTMLElement>('[data-answer]').forEach(answer=>answer.setAttribute('aria-hidden',String(answer.id!=='answer-'+key)))
    }
  }
  function restore(){
    if (filter && history.state?.guideFilter) {
      const {topic,term} = history.state.guideFilter
      const option = [...form.querySelectorAll<HTMLInputElement>('[name=filter]')].find(item=>item.value===topic)
      if (option) option.checked=true
      if (query) query.value=term ?? ''
    }
    if (copy) {
      const answer = [...form.querySelectorAll<HTMLInputElement>('[name=question]')].find(item=>'#answer-'+item.value===location.hash)
      if (answer) answer.checked=true
    }
    render()
  }
  copy?.addEventListener('click',async ()=>{
    const address = new URL(location.pathname,location.origin)
    address.hash='answer-'+selected()[0].value
    try {
      await navigator.clipboard.writeText(address.href)
      if (address.hash==='#answer-'+selected()[0].value) note!.textContent=note!.dataset.copied!
    } catch {
      if (address.hash==='#answer-'+selected()[0].value) note!.textContent=note!.dataset.error+': '+address.href
    }
  })
  form.addEventListener('submit',event=>event.preventDefault())
  form.addEventListener('input',()=>{
    if (copy) history.replaceState(history.state,'','#answer-'+selected()[0].value)
    render()
  })
  if (filter) form.addEventListener('click',event=>{
    if (!(event.target instanceof Element && event.target.closest('a'))) return
    history.replaceState({...history.state,guideFilter:{topic:selected()[0].value,term:query?.value}},'')
  })
  form.querySelector('[data-reset]')!.addEventListener('click',event=>{
    event.preventDefault()
    form.reset()
    if (copy) history.replaceState(history.state,'',location.pathname+location.search)
    render()
  })
  window.addEventListener('pageshow',restore)
  if (copy) window.addEventListener('hashchange',restore)
  restore()
  lab.hidden=false
  const fallback = document.querySelector<HTMLElement>('[data-faq-fallback]')
  if (copy && fallback) fallback.hidden = true
}
