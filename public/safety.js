export function safeLink(value){try{const url=new URL(String(value));return url.protocol==='https:'?url.href:'#'}catch{return '#'}}
