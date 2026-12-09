const poss=n=>{const v=(n.toLocaleLowerCase('tr').match(/[aeıioöuü]/g)||['e']).pop(),h={a:'ın',ı:'ın',e:'in',i:'in',o:'un',u:'un',ö:'ün',ü:'ün'}[v];return n+"'"+(/[aeıioöuü]$/i.test(n)?'n':'')+h};
