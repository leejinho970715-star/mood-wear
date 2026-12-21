import { items, moods } from '../data'
export function generateStaticParams() {
  return [
    {path: []},
    ...'mood-check result shop search wishlist bag my about journal collection lookbook'.split(' ').map(page=>({path:[page]})),
    ...['journal','collection','lookbook'].flatMap(page=>moods.map((_,i)=>({path:[page,String(i)]}))),
    ...items.map(item=>({path:['product',String(item.id)]}))
  ]
}
export default function Page(){return null}
