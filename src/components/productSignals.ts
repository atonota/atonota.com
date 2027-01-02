import { translator } from '../i18n/pick.mjs';
type Example = {labels: string[], frames: {cells: string[]}[]}
/** The first figure of a value: "€1,200", "1.200 €" and "8/10" give 1200, 1200 and 8. */
export const numeric = (value:string) =>
  parseFloat((value.match(/\d[\d.,]*/)?.[0] ?? '').replace(/[.,](?=\d{3}\b)/g,'').replace(',','.'))

// Geometry is calculated from the same local sample as the text. Do not send the catalogue.
export function signalFor(slug:string, example:Example, locale:string) {
  const {frames,labels} = example
  const t = translator(locale)
  const ratios = (column:number, total:number | ((cells:string[])=>number), type = 'arc', name = labels[column]) => {
    const values = frames.map(({cells}) => numeric(cells[column]))
    const limit = typeof total === 'number' ? total : 0
    const scale = limit || Math.max(...values)
    const series = frames.map(({cells},i) => values[i] / (typeof total === 'function' ? total(cells) : scale))
    return { type, name, scale, series, readings: frames.map(({cells})=>cells[column]) }
  }
  switch(slug) {
    case 'billing': return ratios(2,cells => numeric(cells[1]))
    case 'non-profits': return ratios(3,100)
    case 'surveys': return ratios(3,100)
    case 'cloud-hosting': return ratios(2,100,'gauge')
    case 'customer-success': return ratios(1,3,'segments')
    case 'model-operations': return ratios(1,10,'segments')
    case 'it-infrastructure': return ratios(2,4,'segments')
    case 'accounts-payable': return ratios(1,10,'segments')
    case 'education': return ratios(2,0,'seats')
    case 'online-reputation': return ratios(1,5,'stars',labels[0])
    case 'risk-audit': return ratios(1,5,'matrix')
    case 'supply-chain': return ratios(1,0,'inventory')
    case 'erp': return ratios(1,0,'inventory')
    case 'ecommerce': return ratios(1,0,'inventory')
    case 'product-analytics': return ratios(1,100,'funnel')
    case 'legal': return ratios(2,0,'days')
    case 'hr-analytics': return ratios(2,0,'days')
    case 'contract-management': return ratios(1,0,'days')
    case 'relational-databases': return {
      type:'relations', name:t('Sipariş ve müşteri eşleşmesi','Order and customer relationship','Bestellung und Kunde'),
      series:frames.map(({cells})=>cells[1] === frames[0].cells[1] ? 0 : 1),
      readings:frames.map(({cells})=>cells[0]+t(' ile ',' and ',' und ')+cells[1]), scale:0,
    }
    default: return null
  }
}
