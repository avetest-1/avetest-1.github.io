//# allFunctionsCalledOnLoad
function r(r,t,a){var n=-1,e=r.length;t<0&&(t=-t>e?0:e+t),(a=a>e?e:a)<0&&(a+=e),e=t>a?0:a-t>>>0,t>>>=0;for(var o=Array(e);++n<e;)o[n]=r[n+t];return o}export{r as t};