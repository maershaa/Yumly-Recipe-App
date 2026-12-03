import{$ as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,M as d,N as f,P as p,R as m,U as h,W as g,Y as _,Z as v,c as y,et as b,h as x,i as S,it as C,o as w,rt as T,w as E,x as D,z as O}from"./index-DID0Q_5T.js";import{n as k,r as A,t as j}from"./md-DdQNjUfE.js";var ee=`/Yumly-Recipe-App/assets/AddImgPlaceholder-jS0ruRj8.webp`,M=`/Yumly-Recipe-App/assets/noImgPlaceholder-CuYlqQ_t.webp`,N=async(e,t)=>{let{data:n,error:r}=await u.from(`recipes`).insert({...e,user_id:t}).select().single();if(r)throw Error(o(r));return g(n)},P=async(e,t)=>{let{error:n}=await u.storage.from(`recipeImage`).upload(e,t,{cacheControl:`3600`,upsert:!0});if(n)throw Error(o(n));let{data:r}=u.storage.from(`recipeImage`).getPublicUrl(e);return r.publicUrl},F=async(e,t,n)=>{let{data:r,error:i}=await u.from(`recipes`).update(e).eq(`id`,n).eq(`user_id`,t).select().single();if(i)throw Error(o(i));return g(r)},te=async e=>{let{data:t,error:n}=await u.from(`recipes`).select(`*, 
   favorites (
   user_id    )
  `).eq(`id`,e).single();if(n)throw Error(o(n));return g(t)},ne=async({currentUserId:e,searchQuery:t,tag:n,currentPage:r})=>{let i=(r-1)*12,a=i+11,s=u.from(`recipes`).select(`*`,{count:`exact`});n&&n!==`all`&&(s=s.contains(`tags`,[n])),t?.trim()&&(s=s.ilike(`recipe_name`,`%${t}%`)),s=s.eq(`user_id`,e).order(`created_at`,{ascending:!1}).range(i,a);let{data:c,count:l,error:d}=await s;if(d)throw Error(o(d));return{recipes:c.map(e=>g(e)),totalRecipesQty:l??0}},re=async(e,t)=>{let{data:n,error:r}=await u.from(`recipes`).delete().eq(`user_id`,t).eq(`id`,e).select();if(r)throw Error(o(r));if(!n||n.length===0)throw Error(`Recipe not found or you do not have permission to delete it.`)},ie=l.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 380px));
  gap: 24px;
  width: 100%;
  justify-content: space-evenly;
`,I=_(),ae=({recipes:e})=>(0,I.jsx)(ie,{children:e.map(e=>(0,I.jsx)(K,{recipe:e},e.id))}),oe=l.li`
  cursor: pointer;

  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 22px;

  background-color: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  transition: ${({theme:e})=>e.transitions.main};

  &:hover {
    border: ${({theme:e})=>e.colors.hoverBorderAccent};
    box-shadow: ${({theme:e})=>e.colors.hoverShadowAccent};
  }

  img {
    display: block;
    height: 220px;

    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: ${({theme:e})=>e.radii.lg};
    margin-bottom: 16px;
  }
`,L=l.h2`
  margin-bottom: 14px;
  font-size: clamp(18px, 2vw, 22px); //clamp(min, preferred, max)
  font-weight: 700;
  line-height: 1.3;
  color: ${({theme:e})=>e.colors.textPrimary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`,R=l.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  color: ${({theme:e})=>e.colors.textSecondary};
  font-size: 16px;
`,z=l.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  li {
    padding: 6px 10px;

    font-size: 12px;
    font-weight: 600;

    background-color: ${({theme:e})=>e.colors.cardSecondary};
    border: 1px solid ${({theme:e})=>e.colors.border};
    border-radius: ${({theme:e})=>e.radii.lg};
    color: ${({theme:e})=>e.colors.accentSecondary};
  }
`,B=()=>({id:crypto.randomUUID(),name:``,amount:``,unit:`g`}),V=()=>({id:crypto.randomUUID(),text:``}),H=e=>{if(e<60)return e+`min`;{let t=Math.floor(e/60),n=e-60*t;return n?`${t}h ${n}m`:`${t}h`}},U=5,W=e=>{let t=U*1024*1024;return e.size>t?`Слишком большой файл. Выберите файл до ${U} мб`:null},G=(e,t)=>{let n=t.name.split(`.`).pop();return`${e}/${`${crypto.randomUUID()}.${n}`}`},K=({recipe:e})=>{let t=b();if(!e)return;let{id:n,recipe_name:r,image_url:i,tags:a,cooking_time:o}=e,s=e=>{t(`/recipes/${e}`)},c=i||M,l=o===null?`-`:H(o);return(0,I.jsxs)(oe,{onClick:()=>s(n),children:[(0,I.jsx)(`img`,{src:c,alt:r??``,loading:`lazy`}),(0,I.jsx)(L,{children:r}),(0,I.jsxs)(R,{children:[(0,I.jsxs)(`span`,{children:[`Prep time: `,l,` `]}),(0,I.jsx)(z,{children:a?.slice(0,4).map(e=>(0,I.jsx)(`li`,{children:(0,I.jsx)(`span`,{children:e.toUpperCase()})},e))})]})]})},q=l.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: center;

  margin: 50px auto;

  margin: 32px auto;
  width: 100%;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    gap: 15px;
    margin: 40px auto;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    gap: 20px;
    margin: 50px auto;
  }

  li {
    display: inline-flex;
    background-color: ${({theme:e})=>e.colors.surface};
    border: 1px solid ${({theme:e})=>e.colors.border};
    border-radius: ${({theme:e})=>e.radii.lg};
    transition: ${({theme:e})=>e.transitions.main};

    &:hover {
      box-shadow: ${({theme:e})=>e.colors.hoverShadowAccent};
      transform: translateY(-1px);
    }

    &.active {
      background-color: ${({theme:e})=>e.colors.accentBgSuccess};
      border-color: ${({theme:e})=>e.colors.accent};
      box-shadow: ${({theme:e})=>e.colors.hoverShadowAccent};
      transform: none;

      button {
        color: ${({theme:e})=>e.colors.accent};
      }
    }

    button {
      padding: 8px 14px;

      background: transparent;
      border: none;
      outline: none;
      cursor: pointer;

      font-size: 0.9rem;
      font-weight: 500;
      line-height: 1.2;
      color: ${({theme:e})=>e.colors.textSecondary};
      text-transform: uppercase;

      transition: color ${({theme:e})=>e.transitions.main};

      &:hover {
        color: ${({theme:e})=>e.colors.accent};
      }

      @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
        padding: 10px 16px;
      }

      @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
        font-size: 1rem;
      }
    }
  }
`,se=({selectedTag:e,onClick:t})=>(0,I.jsxs)(q,{children:[(0,I.jsx)(`li`,{className:e===`all`?`active`:``,children:(0,I.jsx)(`button`,{type:`button`,onClick:()=>t(`all`),children:`ALL`})}),f.map(({value:n})=>(0,I.jsx)(`li`,{className:n===e?`active`:``,children:(0,I.jsx)(`button`,{type:`button`,onClick:()=>t(n),children:n.toUpperCase()})},n))]}),ce=l.div`
  position: relative;
  display: flex;
  margin: 50px auto;
  width: 100%;
  max-width: 500px;
`,le=l.div`
  position: absolute;

  left: 16px;
  top: 50%;

  transform: translateY(-50%);

  display: flex;
  align-items: center;
  justify-content: center;

  color: ${({theme:e})=>e.colors.textSecondary};

  pointer-events: none;
`,ue=l.input`
  width: 100%;

  padding: 14px 16px 14px 48px;

  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  background-color: ${({theme:e})=>e.colors.surface};
  color: ${({theme:e})=>e.colors.textPrimary};

  font-size: 1rem;

  &:focus {
    outline: none;

    border: ${({theme:e})=>e.colors.accent};

    box-shadow: ${({theme:e})=>e.colors.hoverShadowAccent};
  }

  &::placeholder {
    color: ${({theme:e})=>e.colors.textSecondary};
  }
`,de=({type:e,name:t,placeholder:r,value:i,onChange:a})=>(0,I.jsxs)(ce,{children:[(0,I.jsx)(le,{children:(0,I.jsx)(n,{size:18,"aria-hidden":`true`})}),(0,I.jsx)(ue,{type:e,name:t,placeholder:r,value:i,onChange:a})]}),fe=l.header`
  display: flex;
  align-items: center;
  justify-content: center;
`,pe=({children:e,title:t})=>(0,I.jsxs)(fe,{children:[(0,I.jsx)(i,{title:t}),e]}),me=l.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 24px auto;
  width: 100%;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    gap: 24px;
    margin: 40px auto;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    min-width: 700px;
    max-width: 70%;
  }

  .invalid {
    border: 1px solid ${({theme:e})=>e.colors.danger};
    box-shadow: ${({theme:e})=>e.colors.hoverShadowDanger};

    &:hover,
    &:focus-within {
      border-color: ${({theme:e})=>e.colors.dangerHover||e.colors.danger};
      box-shadow: ${({theme:e})=>e.colors.hoverShadowDanger};
    }
  }
`,J=l.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
  width: 100%;
  padding: 20px;

  background-color: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    padding: 24px;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    padding: 32px;
  }

  label {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: ${({theme:e})=>e.colors.textPrimary};
    font-size: 1rem;
    font-weight: 500;
  }

  /* Стили для базовых инпутов формы */
  input,
  select,
  textarea {
    width: 100%;
    padding: 12px;
    font-size: 1rem;
    background-color: transparent;
    border: 1px solid ${({theme:e})=>e.colors.border};
    border-radius: ${({theme:e})=>e.radii.md};
    color: ${({theme:e})=>e.colors.textPrimary};
    outline: none;
    transition: ${({theme:e})=>e.transitions.main};

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      padding: 14px 18px;
    }

    &:hover,
    &:focus {
      border-color: ${({theme:e})=>e.colors.hoverBorderAccent};
      box-shadow: ${({theme:e})=>e.colors.hoverShadowAccent};
    }

    &::placeholder {
      color: ${({theme:e})=>e.colors.textSecondary};
    }
  }

  select {
    cursor: pointer;
    option {
      background-color: ${({theme:e})=>e.colors.surface};
      color: ${({theme:e})=>e.colors.textPrimary};
    }
  }

  textarea {
    resize: vertical;
    min-height: 120px;
  }
`;l.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    flex: 6;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    max-width: 680px;
  }
`,l.button`
  width: 100%;
  height: 56px;
  font-size: 16px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  margin-top: 24px;
  padding: 18px;

  border: none;
  border-radius: ${({theme:e})=>e.radii.lg};
  background-color: ${({theme:e})=>e.colors.accentSecondary};
  color: ${({theme:e})=>e.colors.background};
  cursor: pointer;
  transition: ${({theme:e})=>e.transitions.main};

  &:hover {
    box-shadow: ${({theme:e})=>e.colors.hoverShadowSecondary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;var he={recipe_name:!1,description:!1,cuisine:!1,cooking_time:!1,servings:!1,image_url:!1,tips:!1},Y=C(T(),1),ge=(e,t,n,i)=>{let[a,o]=(0,Y.useState)(he),[s,c]=(0,Y.useState)(`generalInfo`);return(0,Y.useEffect)(()=>()=>{i.startsWith(`blob:`)&&URL.revokeObjectURL(i)},[i]),{isTouched:a,activeTab:s,setActiveTab:c,handleInfoChange:t=>{let{name:n,value:r}=t.target;e(e=>({...e,[n]:r}))},handleImageSelect:e=>{let i=e.target.files?.[0];if(!i)return;let a=W(i);if(a){r.info(a),e.target.value=``;return}t(i),n(URL.createObjectURL(i))},handleIngredientChange:(t,n)=>{let{name:r,value:i}=n.target;e(e=>({...e,ingredients:e.ingredients.map(e=>e.id===t?{...e,[r]:i}:e)}))},handleStepChange:(t,n)=>{let{value:r}=n.target;e(e=>({...e,instructions:e.instructions.map(e=>e.id===t?{...e,text:r}:e)}))},addIngredient:()=>{e(e=>({...e,ingredients:[...e.ingredients,B()]}))},addStep:()=>{e(e=>({...e,instructions:[...e.instructions,V()]}))},removeIngredient:t=>{e(e=>({...e,ingredients:e.ingredients.filter(e=>e.id!==t)}))},removeStep:t=>{e(e=>({...e,instructions:e.instructions.filter(e=>e.id!==t)}))},removeImage:()=>{t(null),n(``),e(e=>({...e,image_url:``}))},handleInputBlur:e=>{let t=e.currentTarget.name;o(e=>({...e,[t]:!0}))},handleToggleTags:({target:{value:t}})=>{let n=t;e(e=>({...e,tags:e.tags.includes(n)?e.tags.filter(e=>e!==n):[...e.tags,n]}))}}},_e=({recipeForm:e,setRecipeForm:t,handleSubmit:n,setSelectedImageFile:r,imagePreviewUrl:i,setImagePreviewUrl:a,isSubmitting:o,isFormValid:s,submitButtonText:c,validationErrors:l})=>{let{isTouched:u,activeTab:d,setActiveTab:f,handleInfoChange:p,handleImageSelect:m,handleIngredientChange:h,handleStepChange:g,addIngredient:_,addStep:v,removeIngredient:y,removeStep:b,removeImage:x,handleInputBlur:S,handleToggleTags:C}=ge(t,r,a,i);return(0,I.jsxs)(me,{onSubmit:n,children:[(0,I.jsx)(je,{activeTab:d,onTabChange:f}),d===`generalInfo`&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(J,{children:(0,I.jsx)(ye,{values:e,onChange:p,validationErrors:l,handleInputBlur:S,isTouched:u})}),(0,I.jsx)(J,{children:(0,I.jsx)(xe,{tags:e.tags,onChange:C})}),(0,I.jsx)(J,{children:(0,I.jsx)(Oe,{recipe_name:e.recipe_name,imagePreviewUrl:i,handleImageSelect:m,removeImage:x,isImgError:l.image_url,handleInputBlur:S,isTouched:u.image_url})}),(0,I.jsx)(X,{nextStep:`ingredients`,nextStepName:`Ingredients`,onTabChange:f})]}),d===`ingredients`&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(J,{children:(0,I.jsx)(Ce,{ingredients:e.ingredients,onChange:h,addIngredient:_,removeIngredient:y,isIngredientsError:l.ingredients})}),(0,I.jsx)(X,{nextStep:`cooking`,nextStepName:`Cooking Steps`,onTabChange:f})]}),d===`cooking`&&(0,I.jsx)(J,{children:(0,I.jsx)(Te,{instructions:e.instructions,onChange:g,addStep:v,removeStep:b,isStepsError:l.instructions})}),(0,I.jsxs)(E,{type:`submit`,$variant:`submit`,disabled:!s||o,children:[(0,I.jsx)(O,{"aria-hidden":`true`}),c]})]})},ve=l.div`
  display: flex;
  flex-direction: row;
  gap: 30px;
`,ye=({values:e,onChange:t,validationErrors:n,handleInputBlur:r,isTouched:i})=>{let{recipe_name:a,description:o,servings:s,cuisine:c,cooking_time:l,tips:u}=e,{recipe_name:d,description:f,servings:p,cuisine:m,cooking_time:g,tips:_}=n,{recipe_name:v,description:b,servings:x,cuisine:S,cooking_time:C,tips:w}=i,T=d&&v,E=f&&b,D=m&&S,O=g&&C,k=p&&x,A=_&&w;return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`h2`,{children:`Recipe Info`}),(0,I.jsxs)(`label`,{children:[`Title`,(0,I.jsx)(`input`,{type:`text`,name:`recipe_name`,onChange:t,onBlur:r,value:a,placeholder:`Recipe title`,className:T?`invalid`:``})]}),T&&(0,I.jsx)(y,{errorMessage:d}),(0,I.jsxs)(`label`,{children:[`Description`,(0,I.jsx)(`textarea`,{name:`description`,value:o,onChange:t,onBlur:r,placeholder:`Share the story behind this dish or what makes it special...`,className:E?`invalid`:``})]}),E&&(0,I.jsx)(y,{errorMessage:f}),(0,I.jsxs)(`label`,{children:[`Choose a Cuisine`,(0,I.jsxs)(`select`,{name:`cuisine`,value:c,onChange:t,onBlur:r,className:D?`invalid`:``,children:[(0,I.jsx)(`option`,{value:``,disabled:!0,children:`Cuisine...`}),h.map(e=>(0,I.jsx)(`option`,{value:e,children:e},e))]})]}),D&&(0,I.jsx)(y,{errorMessage:m}),(0,I.jsxs)(ve,{children:[(0,I.jsxs)(`label`,{children:[`Cooking Time`,(0,I.jsx)(`input`,{type:`number`,name:`cooking_time`,value:l,onChange:t,onBlur:r,placeholder:`Enter time in mins`,min:`1`,className:O?`invalid`:``})]}),(0,I.jsxs)(`label`,{children:[`Servings`,(0,I.jsx)(`input`,{type:`number`,name:`servings`,placeholder:`Number of servings`,value:s,onChange:t,onBlur:r,min:`1`,className:k?`invalid`:``})]})]}),O&&(0,I.jsx)(y,{errorMessage:g}),k&&(0,I.jsx)(y,{errorMessage:p}),(0,I.jsx)(`label`,{children:(0,I.jsx)(`textarea`,{name:`tips`,rows:3,onChange:t,onBlur:r,value:u,placeholder:`Share your kitchen secrets...`,className:A?`invalid`:``})}),A&&(0,I.jsx)(y,{errorMessage:_})]})},be=l.div`
  width: 100%;

  display: grid;
  grid-template-columns: 1fr; // На мобильных устройствах каждый чекбокс занимает всю ширину строки
  align-items: stretch; // Растягиваем элементы по высоте, если строки отличаются по содержимому

  column-gap: 10px;
  margin-top: 10px;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    grid-template-columns: repeat(
      2,
      1fr
    ); //На планшетах и десктопах отображаем чекбоксы в две колонки

    column-gap: 20px;
    row-gap: 10px;

    align-items: center;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    column-gap: 30px;
  }

  svg {
    color: ${({theme:e})=>e.colors.icon};
  }

  .tagContent {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  label {
    cursor: pointer;

    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 20px;

    margin-bottom: 10px;
    font-size: 1.1rem;
    font-weight: 500;

    transition: ${({theme:e})=>e.transitions.main};
  }

  /* При наведении на всю область label подсвечиваем кастомный checkbox */
  label:hover .customCheckbox {
    background-color: ${({theme:e})=>e.colors.accentBgSuccess};
    border-color: ${({theme:e})=>e.colors.accent};
  }

  input {
    /* Скрываем нативный checkbox,
   оставляя его доступным для клавиатуры и screen readers */
    position: absolute;
    opacity: 0;
    pointer-events: none;

    &:checked ~ .customCheckbox {
      background-color: ${({theme:e})=>e.colors.accent};
      border-color: ${({theme:e})=>e.colors.accent};
    }

    &:hover {
      border-color: transparent;
      box-shadow: none;
    }
  }

  /* Визуальная часть кастомного checkbox. Сам квадратик */
  .customCheckbox {
    position: relative;

    width: 30px;
    height: 30px;

    flex-shrink: 0;

    background-color: ${({theme:e})=>e.colors.surface};
    border: 1px solid ${({theme:e})=>e.colors.border};
    border-radius: ${({theme:e})=>e.radii.sm};

    transition: ${({theme:e})=>e.transitions.main};
  }

  /* Добавляем псевдоэлемент с галочкой только для выбранного checkbox */
  input:checked ~ .customCheckbox::after {
    position: absolute;

    content: '✓';
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 1.25rem;

    color: ${({theme:e})=>e.colors.surface};
  }

  /* Показываем outline только при навигации с клавиатуры */
  input:focus-visible + .customCheckbox {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
    outline-offset: 3px;
  }
`,xe=({onChange:e,tags:t})=>(0,I.jsx)(be,{children:d.map(({value:n,icon:r,label:i})=>(0,I.jsxs)(`label`,{children:[(0,I.jsx)(`input`,{name:`tags`,type:`checkbox`,value:n,checked:t.includes(n),onChange:e}),(0,I.jsx)(`span`,{className:`customCheckbox`}),(0,I.jsxs)(`span`,{className:`tagContent`,children:[r,` `,i]})]},n))}),Se=l.div`
  display: grid;
  /* 
    1fr — название (забирает всё свободное место).
    80px — количество (фиксированная небольшая ширина).
    90px — селект (фиксированная небольшая ширина).
    auto — кнопка удаления (по размеру иконки).
  */
  grid-template-columns: 1fr 80px 80px auto;
  align-items: center;
  width: 100%;
  gap: 10px;
  margin-bottom: 12px;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    grid-template-columns: 1fr 120px 110px auto;
    gap: 15px;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    grid-template-columns: 1fr 110px 80px auto;
    gap: 10px;
  }

  //Убираем стандартную стрелку select
  select {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
  }
`,Ce=({ingredients:e,onChange:t,addIngredient:n,removeIngredient:r,isIngredientsError:i})=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`h2`,{children:`Ingredients`}),e.map(({id:n,name:i,amount:a,unit:o},c)=>(0,I.jsxs)(Se,{children:[(0,I.jsx)(`input`,{type:`text`,name:`name`,onChange:e=>t(n,e),value:i,placeholder:`Ingredient name`}),` `,(0,I.jsx)(`input`,{type:`number`,name:`amount`,min:`0`,step:`0.01`,onChange:e=>t(n,e),value:a,placeholder:`Amount`}),(0,I.jsx)(`select`,{name:`unit`,value:o,onChange:e=>t(n,e),children:s.map(e=>(0,I.jsx)(`option`,{value:e,children:e},e))}),(0,I.jsx)(E,{type:`button`,$variant:`delete`,onClick:()=>r(n),disabled:e.length<=3,"aria-label":`Remove ingredient ${c+1}`,children:(0,I.jsx)(m,{"aria-hidden":`true`})})]},n)),i&&(0,I.jsx)(y,{errorMessage:i}),(0,I.jsxs)(E,{type:`button`,$variant:`add`,onClick:n,children:[(0,I.jsx)(a,{"aria-hidden":`true`}),`Add Ingredient`]})]}),we=l.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  margin-bottom: 16px;

  .step-number {
    font-size: 1.1rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textSecondary};
    padding-top: 10px;
    min-width: 24px;

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1.2rem;
      padding-top: 12px;
    }
  }

  textarea {
    flex: 1;
  }

  /* Кнопка удаления */
  button {
    margin-top: 4px;
  }
`,Te=({instructions:e,onChange:t,addStep:n,removeStep:r,isStepsError:i})=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`h2`,{children:`Steps`}),e.map(({id:n,text:i},a)=>(0,I.jsxs)(we,{children:[(0,I.jsxs)(`span`,{className:`step-number`,children:[a+1,`.`]}),` `,(0,I.jsx)(`textarea`,{"aria-label":`Cooking step ${a+1}`,onChange:e=>t(n,e),value:i,placeholder:`Describe step ${a+1}`,rows:3}),(0,I.jsx)(E,{type:`button`,$variant:`delete`,onClick:()=>r(n),disabled:e.length<=3,"aria-label":`Remove cooking step ${a+1}`,children:(0,I.jsx)(m,{"aria-hidden":`true`})})]},n)),i&&(0,I.jsx)(y,{errorMessage:i}),(0,I.jsxs)(E,{type:`button`,$variant:`add`,onClick:n,children:[(0,I.jsx)(a,{"aria-hidden":`true`}),`Add Step`]})]}),Ee=l.div`
  position: relative;

  display: flex;
  margin: 0 auto;

  background-image: url(${ee});
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;

  width: 250px;
  height: 250px;

  border: 2px dashed ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  cursor: pointer;

  input {
    position: absolute;

    top: 0;
    left: 0;
    opacity: 0;

    width: 100%;
    height: 100%;

    cursor: pointer;
  }
`,De=l.div`
  display: flex;
  flex-direction: column;

  margin: 0 auto;
  gap: 30px;

  width: 100%;
  max-width: 500px;

  img {
    width: 100%;
    display: block;
    aspect-ratio: 4 / 3;
    object-fit: cover;

    border: 2px dashed ${({theme:e})=>e.colors.border};
    border-radius: ${({theme:e})=>e.radii.lg};

    overflow: hidden;
  }

  button {
    width: 100%;
  }
`,Oe=({recipe_name:e,imagePreviewUrl:t,handleImageSelect:n,removeImage:r,isImgError:i,handleInputBlur:a,isTouched:o})=>(0,I.jsxs)(I.Fragment,{children:[t?(0,I.jsxs)(De,{children:[(0,I.jsx)(`img`,{src:t,alt:e||`Recipe image`}),(0,I.jsx)(E,{type:`button`,$variant:`delete`,onClick:r,children:`Replace image`})]}):(0,I.jsx)(Ee,{children:(0,I.jsx)(`label`,{children:(0,I.jsx)(`input`,{type:`file`,accept:`.jpg, .png, .jpeg`,multiple:!1,onChange:n,onBlur:a,name:`imagePreviewUrl`})})}),i&&o&&(0,I.jsx)(y,{errorMessage:i})]}),ke=l.div`
  display: flex;
  gap: 12px;
  width: 100%;
  border-bottom: 1px solid ${({theme:e})=>e.colors.border};
  margin-bottom: 20px;
  overflow-x: auto;
`,Ae=l.button`
  cursor: pointer;

  position: relative;
  padding: 12px 16px;
  white-space: nowrap;
  background: none;
  border: none;

  border-bottom: 2px solid
    ${({$isActive:e,theme:t})=>e?t.colors.accentSecondary:`transparent`};

  color: ${({$isActive:e,theme:t})=>e?t.colors.textPrimary:t.colors.textSecondary};

  transition: ${({theme:e})=>e.transitions.main};

  &:hover {
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  span {
    font-size: 1rem;
    font-weight: 600;

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1.2rem;
    }
  }
`,je=({activeTab:e,onTabChange:t})=>(0,I.jsx)(ke,{role:`tablist`,children:[{id:`generalInfo`,label:`Basic Info`},{id:`ingredients`,label:`Ingredients`},{id:`cooking`,label:`Cooking Steps`}].map(({id:n,label:r})=>{let i=e===n;return(0,I.jsx)(Ae,{type:`button`,role:`tab`,"aria-selected":i,$isActive:i,onClick:()=>t(n),children:(0,I.jsxs)(`span`,{children:[` `,r]})},n)})}),Me=l.button`
  margin: 20px 0 20px auto;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 10px 18px;

  border-radius: ${({theme:e})=>e.radii.md};
  border: none;

  border: 2px solid ${({theme:e})=>e.colors.accent};
  color: ${({theme:e})=>e.colors.textPrimary};

  background: ${({theme:e})=>e.colors.accentBgSuccess};
  cursor: pointer;

  transition: ${({theme:e})=>e.transitions.main};

  &:hover {
    background-color: ${({theme:e})=>e.colors.accent};
    box-shadow: ${({theme:e})=>e.colors.hoverShadowAccent};
    transform: translateY(-2px);
  }

  span {
    font-size: 0.9rem;

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1rem;
    }
  }
`,X=({onTabChange:e,nextStep:t,nextStepName:n})=>(0,I.jsxs)(Me,{type:`button`,onClick:()=>e(t),children:[(0,I.jsxs)(`span`,{children:[` `,n]}),(0,I.jsx)(p,{"aria-hidden":`true`})]},t),Ne=l.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 40px;
  align-items: flex-start;

  background-color: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    grid-template-columns: 1fr 0.9fr;
    gap: 30px;
    align-items: center;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    align-items: flex-start;
  }
`,Pe=({recipe:e,setRecipe:t})=>{let{user_id:n,id:r,recipe_name:i,description:a,servings:o,likes:s,image_url:c,cooking_time:l,tags:u=[],favorites:d=[]}=e,f=l===null?`-`:H(l);return(0,I.jsxs)(Ne,{children:[(0,I.jsx)(Ve,{id:r,servings:o,likes:s,recipe_name:i,cooking_time:f,image_url:c,favorites:d,setRecipe:t}),(0,I.jsx)(We,{id:r,user_id:n,recipe_name:i,cooking_time:f,description:a,tags:u})]})},Fe=l.div`
  position: relative;
  overflow: hidden;

  border-radius: ${({theme:e})=>e.radii.lg};
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    border-top-left-radius: ${({theme:e})=>e.radii.lg};
    border-bottom-left-radius: ${({theme:e})=>e.radii.lg};
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  img {
    width: 100%;
    display: block;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  .badgesWrapper {
    position: absolute;
    bottom: 10px;
    left: 10px;
    right: 10px;

    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 6px;

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      gap: 10px;
      right: auto; /* На планшетах отключаем ограничение по правой стороне */
    }
  }

  .badge {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;

    padding: 4px 8px;
    border: 1px solid ${({theme:e})=>e.colors.border};
    border-radius: ${({theme:e})=>e.radii.pill};
    background-color: ${({theme:e})=>e.colors.cardSecondary};

    span {
      font-size: 0.7rem;
      font-weight: 500;
      color: ${({theme:e})=>e.colors.textPrimary};
      white-space: nowrap; /* Запрещаем тексту внутри бейджа разбиваться на 2 строки */
    }

    svg {
      width: 14px;
      height: 14px;
      color: ${({theme:e})=>e.colors.textPrimary};
    }

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      padding: 6px 9px;
      gap: 6px;

      span {
        font-size: 0.9rem;
      }

      svg {
        width: 18px;
        height: 18px;
      }
    }
  }
`,Ie=l.button`
  position: absolute;
  top: 10px;
  right: 10px;

  width: 35px;
  height: 35px;

  display: flex;
  align-items: center;
  justify-content: center;

  background: ${({theme:e})=>e.colors.cardSecondary};
  border-radius: ${({theme:e})=>e.radii.rounded};
  border: none;

  cursor: pointer;
  transition: ${({theme:e})=>e.transitions.main};

  &:hover {
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.96);
  }

  svg {
    width: 25px;
    height: 25px;

    color: ${({theme:e})=>e.colors.danger};
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    width: 45px;
    height: 45px;

    svg {
      width: 33px;
      height: 33px;
    }
  }
`;function Z(e){return t({tag:`svg`,attr:{viewBox:`0 0 1024 1024`},child:[{tag:`path`,attr:{d:`M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z`},child:[]},{tag:`path`,attr:{d:`M686.7 638.6L544.1 535.5V288c0-4.4-3.6-8-8-8H488c-4.4 0-8 3.6-8 8v275.4c0 2.6 1.2 5 3.3 6.5l165.4 120.6c3.6 2.6 8.6 1.8 11.2-1.7l28.6-39c2.6-3.7 1.8-8.7-1.8-11.2z`},child:[]}]})(e)}function Le(e){return t({tag:`svg`,attr:{fill:`currentColor`,viewBox:`0 0 16 16`},child:[{tag:`path`,attr:{d:`M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z`},child:[]}]})(e)}var Re=async(e,t)=>{let{error:n}=await u.from(`favorites`).insert({user_id:t,recipe_id:e});if(n)throw Error(o(n));let{data:r,error:i}=await u.from(`recipes`).select(`likes`).eq(`id`,e).single();if(i)throw Error(o(i));let{error:a}=await u.from(`recipes`).update({likes:(r.likes??0)+1}).eq(`id`,e);if(a)throw Error(o(a))},ze=async(e,t)=>{let{error:n}=await u.from(`favorites`).delete().eq(`user_id`,t).eq(`recipe_id`,e);if(n)throw Error(o(n));let{data:r,error:i}=await u.from(`recipes`).select(`likes`).eq(`id`,e).single();if(i)throw Error(o(i));let{error:a}=await u.from(`recipes`).update({likes:Math.max((r.likes??0)-1,0)}).eq(`id`,e);if(a)throw Error(o(a))},Be=async({currentUserId:e,currentPage:t,tag:n,searchQuery:r})=>{let i=(t-1)*12,a=i+11,s=u.from(`recipes`).select(`*,
    favorites!inner(*)
  `,{count:`exact`});n&&n!==`all`&&(s=s.contains(`tags`,[n])),r?.trim()&&(s=s.ilike(`recipe_name`,`%${r}%`));let{data:c,count:l,error:d}=await s.eq(`favorites.user_id`,e).order(`created_at`,{ascending:!1}).range(i,a);if(d)throw Error(o(d));return{recipes:c.map(e=>g(e)),totalRecipesQty:l??0}},Ve=({id:e,recipe_name:t,servings:n,cooking_time:i,image_url:a,favorites:s=[],likes:c=0,setRecipe:l})=>{let[u,d]=(0,Y.useState)(!1),{id:f}=S(w),p=a||M,m=s.some(e=>e.user_id===f);return(0,I.jsxs)(Fe,{children:[(0,I.jsx)(`img`,{src:p,alt:t??``,loading:`lazy`}),(0,I.jsx)(Ie,{onClick:async()=>{if(!u){if(!f){r.info(`Please log in previously`);return}d(!0);try{m?(await ze(e,f),l(e=>e&&{...e,favorites:(e.favorites??[]).filter(e=>e.user_id!==f),likes:(e.likes??0)-1})):(await Re(e,f),l(e=>e&&{...e,favorites:[...e.favorites??[],{user_id:f}],likes:(e.likes??0)+1}))}catch(e){r.error(o(e))}finally{d(!1)}}},disabled:u,children:m?(0,I.jsx)(k,{}):(0,I.jsx)(A,{})}),(0,I.jsxs)(`div`,{className:`badgesWrapper`,children:[(0,I.jsxs)(`span`,{className:`badge`,children:[(0,I.jsx)(Z,{"aria-hidden":`true`}),i]}),(0,I.jsxs)(`span`,{className:`badge`,children:[(0,I.jsx)(Le,{"aria-hidden":`true`}),n,` servings`]}),(0,I.jsxs)(`span`,{className:`badge`,children:[(0,I.jsx)(A,{"aria-hidden":`true`}),c,` likes`]})]})]})},He=l.div`
  display: flex;
  flex-direction: column;
  gap: 25px;
  align-items: flex-start;
  padding: 15px 15px 40px 15px;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    padding: 15px;
    gap: 35px;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    gap: 45px;
  }

  h1 {
    font-size: 1.4rem;
    font-weight: 800;
    line-height: 1.4;

    color: ${({theme:e})=>e.colors.textPrimary};

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1.5rem;
    }
    @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
      font-size: 1.7rem;
    }
  }

  .description {
    font-size: 0.9rem;
    font-weight: 400;
    line-height: 1.5;
    color: ${({theme:e})=>e.colors.textSecondary};

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1rem;
    }
  }

  .cookingTimeMain {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;

    font-size: 1rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1.1rem;
    }

    .accent {
      color: ${({theme:e})=>e.colors.accent};
    }
  }

  .tagsList {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 12px;

    li {
      display: flex;
      flex-direction: row;
      gap: 6px;
      align-items: center;

      padding: 6px 12px;
      background-color: ${({theme:e})=>e.colors.accentBgWarning};
      border: 1px solid ${({theme:e})=>e.colors.hoverBorderSecondary};
      border-radius: ${({theme:e})=>e.radii.pill};
      color: ${({theme:e})=>e.colors.accentSecondary};
    }

    svg {
      width: 14px;
      height: 14px;
      color: ${({theme:e})=>e.colors.accentSecondary};
      flex-shrink: 0;
    }

    span {
      font-size: 0.7rem;
      font-weight: 500;
      color: ${({theme:e})=>e.colors.accentSecondary};
      white-space: nowrap; /* Запрещаем тексту внутри бейджа разбиваться на 2 строки */
    }

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      gap: 15px;

      svg {
        width: 16px;
        height: 16px;
      }
      span {
        font-size: 0.85rem;
      }
    }
  }

  .authorName {
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
    margin-top: auto;

    text-align: right;
  }
`,Q=l.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`,Ue=l.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 15px;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    justify-content: flex-end;
  }

  .actionsItem {
    //общий класс для EditBtn и DeleteBtn
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    padding: 8px;
    border-radius: ${({theme:e})=>e.radii.rounded};
    transition: ${({theme:e})=>e.transitions.main};
    text-decoration: none;

    color: ${({theme:e})=>e.colors.textPrimary};
    opacity: 0.7;

    svg {
      display: block;
      width: 26px;
      height: 26px;
      flex-shrink: 0;

      @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
        width: 32px;
        height: 32px;
      }
    }
  }
  .edit {
    color: ${({theme:e})=>e.colors.accent};

    &:hover {
      box-shadow: ${({theme:e})=>e.colors.hoverShadowAccent};
      transform: translateY(-1px);
      opacity: 1;
    }

    &:focus-visible {
      outline: 2px solid ${({theme:e})=>e.colors.accent};
      outline-offset: 2px;
      opacity: 1;
    }
  }

  .delete {
    color: ${({theme:e})=>e.colors.danger};

    &:hover {
      box-shadow: ${({theme:e})=>e.colors.hoverShadowDanger};
      transform: translateY(-1px);
      opacity: 1;
    }

    &:focus-visible {
      outline: 2px solid ${({theme:e})=>e.colors.danger};
      outline-offset: 2px;
      opacity: 1;
    }
  }
`,We=({id:t,user_id:n,recipe_name:i,cooking_time:a,description:s,tags:c})=>{let l=e(),u=b(),{id:d}=S(w),p=d===n,m=e=>{let t=f.find(t=>t.value===e.toLowerCase());return t?t.icon:null},h=async(e,t)=>{try{await re(e,t),r.success(`Recipe deleted successfully.`),u(`/my-recipes`)}catch(e){console.error(o(e)),r.error(`Failed to delete the recipe. Please try again.`)}};return(0,I.jsxs)(He,{children:[(0,I.jsxs)(Q,{children:[(0,I.jsx)(`h1`,{children:i}),p&&(0,I.jsxs)(Ue,{children:[(0,I.jsx)(v,{className:`actionsItem edit`,to:`/my-recipes/${t}/edit`,state:l.state,"aria-label":`Edit recipe`,children:(0,I.jsx)(D,{"aria-hidden":`true`})}),(0,I.jsx)(`button`,{className:`actionsItem delete`,type:`button`,onClick:()=>h(t,d),"aria-label":`Delete recipe`,children:(0,I.jsx)(j,{"aria-hidden":`true`})})]})]}),(0,I.jsx)(`p`,{className:`description`,children:s}),(0,I.jsxs)(`span`,{className:`cookingTimeMain`,children:[(0,I.jsx)(Z,{className:`accent`,size:22,"aria-hidden":`true`}),(0,I.jsx)(`span`,{children:` Prep time:`}),(0,I.jsx)(`span`,{className:`accent`,children:a})]}),(0,I.jsx)(`ul`,{className:`tagsList`,children:c?.map(e=>(0,I.jsxs)(`li`,{children:[m(e),(0,I.jsx)(`span`,{children:e.toUpperCase()})]},e))})]})};function Ge(e){return t({tag:`svg`,attr:{viewBox:`0 0 512 512`},child:[{tag:`path`,attr:{d:`M255 22.31c-21.2 0-40.5 10.78-50.5 27.63l-4.4 7.42-7.6-4.08c-7.1-3.85-15.2-5.89-23.3-5.89-28.3 0-51.3 23.57-51.3 53.21 0 26.5 18.6 48.6 43.5 52.6l7.6 1.2v53.4c57.9-11.1 116-11.6 174 0v-69.7l4.8-2.6c15.7-8.3 26.1-26.1 26.1-46.15 0-28.8-20.7-51.12-45.4-51.12-6.5 0-13 1.61-18.9 4.72l-6.2 3.2-4.6-5.09C288 29.29 272 22.31 255 22.31zm1 194.79c-25.6 0-51.1 2.4-76.7 7-.9 6-1.3 12.2-1.3 18.6 0 29 9.2 55.2 23.6 73.7 14.4 18.5 33.5 29.3 54.4 29.3s40-10.8 54.4-29.3c14.4-18.5 23.6-44.7 23.6-73.7 0-6.4-.5-12.7-1.3-18.7-25.6-4.7-51.1-7-76.7-6.9zM208.7 348l-89.2 29.7-27.98 112H321.6L307.1 388l17.8-2.6 14.9 104.3h80.7l-28-112-89.2-29.7c-13.8 9.9-30 15.7-47.3 15.7-17.3 0-33.5-5.8-47.3-15.7zm69.3 52.7a9.999 9.999 0 0 1 10 10 9.999 9.999 0 0 1-10 10 9.999 9.999 0 0 1-10-10 9.999 9.999 0 0 1 10-10zm7 46a10 10 0 0 1 10 10 10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10z`},child:[]}]})(e)}var Ke=l.div`
  display: grid;
  grid-template-columns: minmax(0px, 1fr);

  gap: 40px;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
    align-items: stretch; //обе колонки грида будут строго одинаковой высоты, независимо от количества ингредиентов или шагов
  }

  .ingredientsAndTips {
    .tips {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;
      gap: 20px;

      padding: 18px;
      /* max-width: 600px; */

      border: 1px solid ${({theme:e})=>e.colors.border};
      background-color: ${({theme:e})=>e.colors.accentBgSuccess};
      border-radius: ${({theme:e})=>e.radii.lg};

      font-size: 0.9rem;
      font-weight: 400;
      color: ${({theme:e})=>e.colors.textPrimary};
      line-height: 1.4;

      @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
        font-size: 1rem;
      }
      @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
        font-size: 1.1rem;
      }

      svg {
        width: 30px;
        height: 30px;
        flex-shrink: 0; //  запрещаем иконке сжиматься, если текст длинный */
        color: ${({theme:e})=>e.colors.accent};

        @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
          width: 40px;
          height: 40px;
        }
      }
    }
  }
`,$=l.div`
  width: 100%;
  padding: 30px;

  display: flex;
  flex-direction: column;
  align-items: stretch; /* растягиваем по ширине */
  justify-content: flex-start;
  gap: 30px;

  background-color: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  h3 {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;

    font-size: 1.25rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.textPrimary};

    margin-bottom: 30px;

    padding-bottom: 25px;
    border-bottom: 2px solid ${({theme:e})=>e.colors.accent};

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1.5rem;
    }
    @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
      font-size: 1.7rem;
    }

    svg {
      width: 30px;
      height: 30px;
      flex-shrink: 0; //  запрещаем иконке сжиматься, если текст длинный */
      color: ${({theme:e})=>e.colors.accent};
    }

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      width: 40px;
      height: 40px;
    }
  }
`,qe=l.ul`
  padding: 0;
  margin: 0;

  li {
    width: 100%;

    display: grid;
    grid-template-columns: auto 1fr auto;
    gap: 15px;

    padding: 10px 20px;

    align-items: center;
    border-bottom: 1px dashed ${({theme:e})=>e.colors.border};
  }

  .dot {
    font-size: 1rem;
    font-weight: 600;
    color: ${({theme:e})=>e.colors.accent};

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1.8rem;
    }
  }

  .ingredient {
    font-size: 0.9rem;
    font-weight: 400;
    color: ${({theme:e})=>e.colors.textPrimary};
    line-height: 1.4;

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1rem;
    }
    @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
      font-size: 1.1rem;
    }
  }
`,Je=l.ul`
  padding: 0;
  margin: 0;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: baseline;

  gap: 20px;

  li {
    display: flex;
    flex-direction: row;
    align-items: flex-start;

    justify-content: flex-start;

    gap: 10px;
    padding: 5px 10px;

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      gap: 20px;
      padding: 10px 20px;
    }

    .step {
      width: 20px;
      height: 20px;

      display: flex;
      align-items: center;
      justify-content: center;

      flex-shrink: 0;

      border-radius: ${({theme:e})=>e.radii.rounded};
      background-color: ${({theme:e})=>e.colors.accentBgSuccess};
      color: ${({theme:e})=>e.colors.accent};

      font-size: 0.9rem;
      font-weight: 600;

      @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
        width: 40px;
        height: 40px;

        font-size: 1rem;
      }
      @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
        font-size: 1.1rem;
      }
    }

    .text {
      font-size: 0.9rem;
      font-weight: 400;
      color: ${({theme:e})=>e.colors.textPrimary};
      line-height: 1.4;

      @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
        font-size: 1rem;
      }
      @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
        font-size: 1.1rem;
      }
    }
  }
`,Ye=({ingredients:e,instructions:t,tips:n})=>(0,I.jsxs)(Ke,{children:[(0,I.jsxs)($,{className:`ingredientsAndTips`,children:[(0,I.jsxs)(`h3`,{children:[(0,I.jsx)(c,{"aria-hidden":`true`}),`Ingredients`]}),(0,I.jsx)(qe,{children:e.map(({name:e,amount:t,unit:n},r)=>(0,I.jsxs)(`li`,{children:[(0,I.jsx)(`span`,{className:`dot`,children:`•`}),(0,I.jsx)(`span`,{className:`ingredient`,children:e}),(0,I.jsxs)(`span`,{className:`ingredient`,children:[t,` `,n]})]},r))}),(0,I.jsxs)(`p`,{className:`tips`,children:[(0,I.jsx)(x,{"aria-hidden":`true`}),(0,I.jsxs)(`span`,{children:[n,` `]})]})]}),(0,I.jsxs)($,{className:`preparingSteps`,children:[(0,I.jsxs)(`h3`,{children:[(0,I.jsx)(Ge,{"aria-hidden":`true`}),`Instructions`]}),(0,I.jsx)(Je,{children:t.map(({step:e,text:t},n)=>(0,I.jsxs)(`li`,{children:[(0,I.jsxs)(`span`,{className:`step`,children:[e,`.`]}),(0,I.jsx)(`span`,{className:`text`,children:t})]},n))})]})]}),Xe=l.div`
  display: flex;
  flex-direction: column;
  gap: 30px;

  margin: 0 auto;
  padding: 50px 0;
`,Ze=({recipe:e,setRecipe:t})=>{let{tips:n,ingredients:r,instructions:i}=e;return(0,I.jsxs)(Xe,{children:[(0,I.jsx)(Pe,{recipe:e,setRecipe:t}),(0,I.jsx)(Ye,{tips:n??``,ingredients:r??[],instructions:i??[]})]})};export{de as a,V as c,ne as d,te as f,N as h,pe as i,B as l,P as m,Be as n,se as o,F as p,_e as r,G as s,Ze as t,ae as u};