/* Give Nepali passages an explicit language for assistive technology and pronunciation. */
(()=>{const mark=()=>document.querySelectorAll('.np:not([lang])').forEach(node=>node.setAttribute('lang','ne'));mark();new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});})();
