/* Observe visibility before assigning URLs: hidden dialogs never download images. */
(()=>{
 let priorityImages=0;
 const seen=new WeakSet();
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const img=entry.target;const src=img.dataset.src;if(src){const rect=img.getBoundingClientRect();const inViewport=rect.top<innerHeight&&rect.bottom>0;if(inViewport&&priorityImages<2){img.fetchPriority='high';img.loading='eager';priorityImages++;}else{img.fetchPriority='low';img.loading='lazy';}img.decoding='async';img.src=src;delete img.dataset.src;}observer.unobserve(img);}},{rootMargin:'120px 0px',threshold:0});
 function scan(root){if(root.nodeType!==1)return;const list=root.matches('img[data-src]')?[root]:root.querySelectorAll('img[data-src]');for(const img of list){if(!seen.has(img)){seen.add(img);observer.observe(img);}}}
 scan(document.documentElement);
 new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)scan(node);}).observe(document.documentElement,{childList:true,subtree:true});
})();
