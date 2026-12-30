// Mép ô vẫn dùng từng đỉnh của lưới vật lý, để hai mức chi tiết ghép kín.
// Bên trong, các khối 4×4 dùng một quạt tam giác, kể cả khối cuối bị lẻ.
export function farIndices(row:number,col:number,rows:number,cols:number,stride:number) {
  const out:number[]=[]
  const lastZ=row+rows,lastX=col+cols
  for (let z=row;z<lastZ;) {
    const endZ=lastZ-z<=5 ? lastZ : z+4
    for (let x=col;x<lastX;) {
      const endX=lastX-x<=5 ? lastX : x+4
      const center=Math.floor((z+endZ)/2)*stride+Math.floor((x+endX)/2)
      const a=z*stride+x,b=endZ*stride+x,c=endZ*stride+endX,d=z*stride+endX
      const edge=(from:number,to:number,step:number)=>{
        for (let i=from;i!==to;i+=step) out.push(center,i,i+step)
      }
      edge(a,b,x===col?stride:b-a)
      edge(b,c,endZ===lastZ?1:c-b)
      edge(c,d,endX===lastX?-stride:d-c)
      edge(d,a,z===row?-1:a-d)
      x=endX
    }
    z=endZ
  }
  return new Uint32Array(out)
}
