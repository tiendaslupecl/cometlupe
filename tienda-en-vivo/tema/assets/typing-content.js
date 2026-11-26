(function(){if(!document.querySelector('#typing-cursor-styles')){const style=document.createElement('style');style.id='typing-cursor-styles';style.textContent=`
      @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
      }
      .typing-cursor {
        color: inherit;
        font-weight: bold;
      }
      .typing-complete {
        /* Add any completion styles here */
      }
    `;document.head.appendChild(style)}
const observerOptions={threshold:0.3,rootMargin:'0px 0px -50px 0px'};const typingObserver=new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting){const item=entry.target;if(item.hasAttribute('data-typing-content')&&!item.classList.contains('typing-active')){startTypingEffect(item)}}})},observerOptions);function startTypingEffect(item){item.classList.add('typing-active');const content=item.querySelector('.instagram-item__content');const textBlocks=content.querySelectorAll('.text-block');const allTextElements=[];textBlocks.forEach((textBlock,blockIndex)=>{const allTexts=textBlock.querySelectorAll('p');allTexts.forEach((textElement,textIndex)=>{allTextElements.push({element:textElement,blockIndex:blockIndex,textIndex:textIndex})})});const originalTexts=allTextElements.map(textData=>textData.element.textContent);allTextElements.forEach((textData)=>{textData.element.style.opacity='0';textData.element.style.visibility='hidden'});let currentTextIndex=0;function typeNextText(){if(currentTextIndex>=allTextElements.length){setTimeout(()=>{reverseTypeAllTexts()},2000);return}
const textData=allTextElements[currentTextIndex];const textElement=textData.element;const originalText=originalTexts[currentTextIndex];textElement.style.opacity='1';textElement.style.visibility='visible';textElement.textContent='';const cursor=document.createElement('span');cursor.className='typing-cursor';cursor.textContent='_';cursor.style.animation='blink 1s infinite';textElement.appendChild(cursor);let charIndex=0;const typeInterval=setInterval(()=>{if(charIndex<originalText.length){const charSpan=document.createElement('span');charSpan.textContent=originalText[charIndex];textElement.insertBefore(charSpan,cursor);charIndex++}else{clearInterval(typeInterval);setTimeout(()=>{cursor.remove();setTimeout(()=>{currentTextIndex++;typeNextText()},500)},300)}},80)}
function reverseTypeAllTexts(){let currentReverseIndex=allTextElements.length-1;function reverseTypeNextText(){if(currentReverseIndex<0){setTimeout(()=>{currentTextIndex=0;typeNextText()},1000);return}
const textData=allTextElements[currentReverseIndex];const textElement=textData.element;const currentText=textElement.textContent;if(currentText.length===0){currentReverseIndex--;reverseTypeNextText();return}
textElement.textContent=currentText.slice(0,-1);if(textElement.textContent.length===0){textElement.style.opacity='0';textElement.style.visibility='hidden'}
setTimeout(()=>{reverseTypeNextText()},50)}
reverseTypeNextText()}
function clearAllTexts(){allTextElements.forEach((textData)=>{textData.element.textContent=''})}
function resetTexts(){allTextElements.forEach((textData,index)=>{textData.element.textContent=originalTexts[index];textData.element.style.opacity='0';textData.element.style.visibility='hidden'})}
if(allTextElements.length>0){typeNextText()}}
const instagramItems=document.querySelectorAll('.instagram-item[data-typing-content="true"]');instagramItems.forEach(item=>{typingObserver.observe(item)});function cleanup(){typingObserver.disconnect()}})()