function filterGifts(gifts: string[]): string[] {

  let regaloslimpios : string[] = []

  for (const  regalo in gifts){
    const nombreRegalo = gifts[regalo];
      if (nombreRegalo.includes("#")){
        
        }
        else{
          regaloslimpios.push(nombreRegalo)
        }

    }
  return regaloslimpios
}