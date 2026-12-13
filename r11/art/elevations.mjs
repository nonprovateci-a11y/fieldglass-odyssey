// Decode embedded terrain grids without an intermediate array of numbers.
function bytesOf(encoded){
  let bytes;
  if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(encoded);
  else{
    const raw=atob(encoded);
    bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  }
  return bytes;
}
// Scanline prediction makes high relief compress well. Decode once, with
// no asynchronous request between arriving on a planet and landing on it.
export function unpack(encoded,width,height=width){
  const bytes=bytesOf(encoded),values=new Int16Array(width*height);
  let i=0;
  for(let row=0;row<height;row++){
    let slope=0;
    for(let x=0;x<width;x++){
      let raw=0,shift=0,b;
      do{
        if(i>=bytes.length||shift>14)throw Error('Incomplete elevation field');
        b=bytes[i++];
        raw|=(b&127)<<shift;
        shift+=7;
      }while(b&128);
      slope+=(raw>>>1)^-(raw&1);
      const n=row*width+x;
      values[n]=slope+(row?values[n-width]:0);
    }
  }
  if(i!==bytes.length)throw Error('Incomplete elevation field');
  return values;
}
