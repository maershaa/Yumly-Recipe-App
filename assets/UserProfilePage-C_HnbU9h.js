import{F as e,J as t,K as n,R as r,Y as i,_ as a,f as o,g as s,i as c,nt as l,o as u,q as d,s as f,tt as p}from"./index-Bd0uNW9I.js";import{i as m,n as h}from"./md-4NGysEhJ.js";import{r as g}from"./api-CxNOVGu4.js";var _=n.header`
  position: relative;
  isolation: isolate;
  overflow: hidden;

  display: flex;
  flex-direction: column;
  gap: 24px;

  width: 100%;
  margin: 0 auto;
  padding: 24px 20px;

  background-color: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};
  box-shadow: ${({theme:e})=>e.shadows.main};

  &::before,
  &::after {
    content: '';
    position: absolute;

    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
  }

  &&::before {
    width: 300px;
    height: 300px;

    top: -120px;
    left: -120px;

    background: ${({theme:e})=>e.colors.accentBgSuccess};
  }

  &&::after {
    width: 250px;
    height: 250px;

    right: -80px;
    bottom: -80px;

    background: ${({theme:e})=>e.colors.accentBgWarning};

    pointer-events: none;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    padding: 40px;
    gap: 30px;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    padding: 48px;
  }
`,v=n.div`
  display: flex;
  align-items: center;
  gap: 16px;

  position: relative;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    gap: 24px;
  }
`,y=n.div`
  flex-shrink: 0; //запрещает элементу уменьшаться при нехватке свободного места

  display: flex;
  align-items: center;
  justify-content: center;

  width: 64px;
  height: 64px;

  border-radius: ${({theme:e})=>e.radii.rounded};

  background-color: ${({theme:e})=>e.colors.cardSecondary};
  color: ${({theme:e})=>e.colors.accent};

  font-size: 2rem;
  font-weight: 700;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    width: 100px;
    height: 100px;

    font-size: 3.5rem;
  }

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    width: 120px;
    height: 120px;

    font-size: 4rem;
  }
`,b=n.div`
  display: flex;
  flex-direction: column;

  gap: 6px;
  min-width: 0;

  .greetingTitle {
    font-size: 1.3rem;

    font-weight: 700;
    line-height: 1.3;

    overflow-wrap: anywhere; //разрешает браузеру переносить длинное слово в любом месте, если оно не помещается в контейнер

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 2rem;
    }

    @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
      font-size: 2.5rem;
    }

    span {
      color: ${({theme:e})=>e.colors.accent};
    }
  }

  .greetingSubtitle {
    font-size: 0.8rem;

    font-weight: 500;
    line-height: 1.5;

    color: ${({theme:e})=>e.colors.textSecondary};

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      font-size: 1rem;
    }

    @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
      font-size: 1.1rem;
    }
  }
`,x=n.div`
  position: relative;

  padding-top: 16px;

  border-top: 1px solid ${({theme:e})=>e.colors.border};

  font-size: 0.9rem;
  font-style: italic;
  line-height: 1.6;
`,S=d(),C=({name:e})=>{if(!e)return;let t=e.trim().at(0)?.toUpperCase();return(0,S.jsxs)(_,{children:[(0,S.jsxs)(v,{children:[(0,S.jsx)(y,{"aria-hidden":`true`,children:t}),(0,S.jsxs)(b,{children:[(0,S.jsxs)(`h1`,{className:`greetingTitle`,children:[`Hello, `,(0,S.jsxs)(`span`,{children:[e,`!`]})]}),(0,S.jsx)(`p`,{className:`greetingSubtitle`,children:`Collect recipes, create memories.`})]})]}),(0,S.jsx)(x,{children:`Your personal space for all things delicious.`})]})},w=n.section`
  margin-top: 70px;

  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: stretch;

  @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
    flex-direction: row;
    gap: 20px;
  }

  .nextSvg {
    display: block;
    width: 26px;
    height: 26px;
    flex-shrink: 0;

    @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
      width: 32px;
      height: 32px;
    }
  }
`,T=n.div`
  display: flex;
  flex: 1; /* равнозначно flex: 1 1 0% — делит доступное пространство поровну */
  min-width: 0; /* помогает при длинном тексте без переноса */
  min-height: 100px;

  padding: 24px;
  background-color: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  transition: ${({theme:e})=>e.transitions.main};

  &:hover {
    transform: translateY(-4px);
  }

  .info {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;

    gap: 16px;

    width: 100%;
    min-width: 0;

    svg {
      display: block;

      flex-shrink: 0;

      width: 26px;
      height: 26px;
    }

    h3 {
      min-width: 0;
      margin: 0;

      overflow-wrap: anywhere; //разрешает браузеру переносить длинное слово в любом месте, если оно не помещается в контейнер
      text-align: left;

      font-size: 1rem;
      font-weight: 500;
      line-height: 1.4;

      color: ${({theme:e})=>e.colors.textPrimary};

      @media (min-width: ${({theme:e})=>e.breakpoints.mobileLarge}) {
        font-size: 1.6rem;
      }
    }

    h2 {
      flex-shrink: 0;
      margin: 0 0 0 auto;

      font-size: 1.8rem;
      font-weight: 800;
      line-height: 1.2;

      color: ${({theme:e})=>e.colors.textPrimary};

      @media (min-width: ${({theme:e})=>e.breakpoints.mobileLarge}) {
        font-size: 2.1rem;
      }
    }

    h2:last-child {
      margin-right: 40px; //так как 3 компонент не имеет > для перехода по ссылке

      @media (min-width: ${({theme:e})=>e.breakpoints.tablet}) {
        margin-right: 0;
      }
    }
  }
`,E=({userRecipesQty:e,userFavoritesRecipesQty:t,userRecipesRating:n})=>(0,S.jsxs)(w,{children:[(0,S.jsx)(T,{children:(0,S.jsxs)(i,{to:`/my-recipes`,className:`info`,children:[(0,S.jsx)(o,{"aria-hidden":`true`}),(0,S.jsx)(`h3`,{children:`My Recipes`}),(0,S.jsx)(`h2`,{children:e}),(0,S.jsx)(m,{className:`nextSvg`,"ria-hidden":`true`})]})}),(0,S.jsx)(T,{children:(0,S.jsxs)(i,{to:`/my-recipes/favorites`,className:`info`,children:[(0,S.jsx)(h,{"ria-hidden":`true`}),(0,S.jsx)(`h3`,{children:`Favorites`}),(0,S.jsx)(`h2`,{children:t}),(0,S.jsx)(m,{className:`nextSvg`,"ria-hidden":`true`})]})}),(0,S.jsx)(T,{children:(0,S.jsxs)(`div`,{className:`info`,children:[(0,S.jsx)(a,{"ria-hidden":`true`}),(0,S.jsx)(`h3`,{children:`Recipe Likes`}),(0,S.jsx)(`h2`,{children:n})]})})]}),D=n.section`
  margin-top: 70px;

  display: flex;
  flex-direction: column;
  gap: 32px;
`,O=n.header`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;

  .sectionIcon {
    width: 30px;
    height: 30px;
    flex-shrink: 0; //  запрещаем иконке сжиматься, если текст длинный */
  }

  .sectionTitle {
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1.2;

    color: ${({theme:e})=>e.colors.textPrimary};

    @media (min-width: ${({theme:e})=>e.breakpoints.mobileLarge}) {
      font-size: 2rem;
    }
  }
`,k=n.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: start;

  padding: 24px;
  background-color: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  .infoRow {
    margin: 0 0 5px 0;
    @media (min-width: ${({theme:e})=>e.breakpoints.mobileLarge}) {
      margin: 12px 0;
    }
  }

  .infoLabel {
    margin: 0 0 5px 0;

    overflow-wrap: anywhere; //разрешает браузеру переносить длинное слово в любом месте, если оно не помещается в контейнер

    font-size: 1.2rem;
    font-weight: 500;

    color: ${({theme:e})=>e.colors.textPrimary};

    @media (min-width: ${({theme:e})=>e.breakpoints.mobileLarge}) {
      margin: 0;
      width: 150px;
      float: left; // это способ создать две колонки. или можно использовать Grid
    }
  }

  .infoValue {
    margin: 0 0 15px 0;

    overflow-wrap: anywhere; //разрешает браузеру переносить длинное слово в любом месте, если оно не помещается в контейнер

    font-size: 1.2rem;
    font-weight: 500;

    color: ${({theme:e})=>e.colors.textSecondary};

    @media (min-width: ${({theme:e})=>e.breakpoints.mobileLarge}) {
      margin: 0 0 0 150px; //отступ на размер ширины левой колонки
    }
  }
`,A=({name:e,email:t,registerDate:n})=>(0,S.jsxs)(D,{children:[(0,S.jsxs)(O,{children:[(0,S.jsx)(s,{className:`sectionIcon`,"aria-hidden":`true`}),(0,S.jsx)(`h2`,{className:`sectionTitle`,children:`Personal Information`})]}),(0,S.jsxs)(k,{children:[(0,S.jsxs)(`dl`,{className:`infoRow`,children:[(0,S.jsx)(`dt`,{className:`infoLabel`,children:`Name`}),(0,S.jsx)(`dd`,{className:`infoValue`,children:e})]}),(0,S.jsxs)(`dl`,{className:`infoRow`,children:[(0,S.jsx)(`dt`,{className:`infoLabel`,children:`Email`}),(0,S.jsx)(`dd`,{className:`infoValue`,children:t})]}),(0,S.jsxs)(`dl`,{className:`infoRow`,children:[(0,S.jsx)(`dt`,{className:`infoLabel`,children:`Member Since`}),(0,S.jsx)(`dd`,{className:`infoValue`,children:n})]})]})]}),j=l(p(),1);function M(e){return r({tag:`svg`,attr:{viewBox:`0 0 512 512`},child:[{tag:`path`,attr:{fill:`none`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`32`,d:`M262.29 192.31a64 64 0 1 0 57.4 57.4 64.13 64.13 0 0 0-57.4-57.4zM416.39 256a154.34 154.34 0 0 1-1.53 20.79l45.21 35.46a10.81 10.81 0 0 1 2.45 13.75l-42.77 74a10.81 10.81 0 0 1-13.14 4.59l-44.9-18.08a16.11 16.11 0 0 0-15.17 1.75A164.48 164.48 0 0 1 325 400.8a15.94 15.94 0 0 0-8.82 12.14l-6.73 47.89a11.08 11.08 0 0 1-10.68 9.17h-85.54a11.11 11.11 0 0 1-10.69-8.87l-6.72-47.82a16.07 16.07 0 0 0-9-12.22 155.3 155.3 0 0 1-21.46-12.57 16 16 0 0 0-15.11-1.71l-44.89 18.07a10.81 10.81 0 0 1-13.14-4.58l-42.77-74a10.8 10.8 0 0 1 2.45-13.75l38.21-30a16.05 16.05 0 0 0 6-14.08c-.36-4.17-.58-8.33-.58-12.5s.21-8.27.58-12.35a16 16 0 0 0-6.07-13.94l-38.19-30A10.81 10.81 0 0 1 49.48 186l42.77-74a10.81 10.81 0 0 1 13.14-4.59l44.9 18.08a16.11 16.11 0 0 0 15.17-1.75A164.48 164.48 0 0 1 187 111.2a15.94 15.94 0 0 0 8.82-12.14l6.73-47.89A11.08 11.08 0 0 1 213.23 42h85.54a11.11 11.11 0 0 1 10.69 8.87l6.72 47.82a16.07 16.07 0 0 0 9 12.22 155.3 155.3 0 0 1 21.46 12.57 16 16 0 0 0 15.11 1.71l44.89-18.07a10.81 10.81 0 0 1 13.14 4.58l42.77 74a10.8 10.8 0 0 1-2.45 13.75l-38.21 30a16.05 16.05 0 0 0-6.05 14.08c.33 4.14.55 8.3.55 12.47z`},child:[]}]})(e)}function N(e){return r({tag:`svg`,attr:{version:`1.1`,viewBox:`0 0 16 16`},child:[{tag:`path`,attr:{d:`M13.657 2.343c-1.511-1.511-3.52-2.343-5.657-2.343s-4.146 0.832-5.657 2.343c-1.511 1.511-2.343 3.52-2.343 5.657s0.832 4.146 2.343 5.657c1.511 1.511 3.52 2.343 5.657 2.343s4.146-0.832 5.657-2.343c1.511-1.511 2.343-3.52 2.343-5.657s-0.832-4.146-2.343-5.657zM14 8c0 1.294-0.412 2.494-1.111 3.475l-8.364-8.364c0.981-0.699 2.181-1.111 3.475-1.111 3.308 0 6 2.692 6 6zM2 8c0-1.294 0.412-2.494 1.111-3.475l8.364 8.364c-0.981 0.699-2.181 1.111-3.475 1.111-3.308 0-6-2.692-6-6z`},child:[]}]})(e)}var P=n.section`
  margin-top: 70px;

  display: flex;
  flex-direction: column;
  gap: 24px;
`,F=n.header`
  display: flex;
  align-items: center;
  gap: 12px;

  .sectionIcon {
    width: 30px;
    height: 30px;
    flex-shrink: 0; //  запрещаем иконке сжиматься, если текст длинный */
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .sectionTitle {
    font-size: 1.6rem;
    font-weight: 700;
    line-height: 1.2;

    color: ${({theme:e})=>e.colors.textPrimary};

    @media (min-width: ${({theme:e})=>e.breakpoints.mobileLarge}) {
      font-size: 2rem;
    }
  }
`,I=n.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: start;

  padding: 24px;
  background-color: ${({theme:e})=>e.colors.surface};
  border: 1px solid ${({theme:e})=>e.colors.border};
  border-radius: ${({theme:e})=>e.radii.lg};

  .settingRow {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 16px;

    font-size: 1.2rem;
    font-weight: 500;

    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .settingIcon {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .settingLabel {
    font-size: 1.1rem;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  .settingControl {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-left: auto;
  }

  .settingValue {
    font-size: 1rem;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .actionButton {
    padding: 8px 12px;
    border: 1px solid ${({theme:e})=>e.colors.danger};
    border-radius: ${({theme:e})=>e.radii.md};
    background-color: transparent;

    color: ${({theme:e})=>e.colors.textPrimary};
    font: inherit;

    transition: ${({theme:e})=>e.transitions.main};

    &:hover {
      background-color: ${({theme:e})=>e.colors.dangerHover};
      box-shadow: ${({theme:e})=>e.colors.hoverShadowDanger};
    }
  }
`,L=()=>{let n=(0,j.useContext)(t);if(!n)throw Error(`HeaderComponent must be used within ThemeProvider`);let{theme:r}=n;return(0,S.jsxs)(P,{children:[(0,S.jsxs)(F,{children:[(0,S.jsx)(M,{className:`sectionIcon`,"aria-hidden":`true`}),(0,S.jsx)(`h2`,{className:`sectionTitle`,children:`Account Settings`})]}),(0,S.jsxs)(I,{children:[(0,S.jsxs)(`div`,{className:`settingRow`,children:[(0,S.jsx)(e,{className:`settingIcon`,"aria-hidden":`true`}),(0,S.jsx)(`span`,{className:`settingLabel`,children:`Site theme `}),` `,(0,S.jsxs)(`div`,{className:`settingControl`,children:[(0,S.jsx)(`span`,{className:`settingValue`,children:r}),(0,S.jsx)(f,{})]})]}),(0,S.jsxs)(`div`,{className:`settingRow`,children:[(0,S.jsx)(N,{className:`settingIcon resetPassword`,"aria-hidden":`true`}),(0,S.jsx)(`span`,{className:`settingLabel`,children:`Password `}),(0,S.jsx)(i,{className:`actionButton`,to:`/update-password`,state:{from:`settings`},children:`Change password`})]})]})]})},R=()=>{let{id:e,email:t,name:n,created_at:r}=c(u),i=new Date(r).toLocaleDateString(`en-US`,{year:`numeric`,month:`long`,day:`numeric`}),[a,o]=(0,j.useState)({userRecipesQty:0,userFavoritesRecipesQty:0,userRecipesTotalLikes:0}),s=async()=>{let{likes:t,totalUserRecipes:n,favoriteRecipesQty:r}=await g(e);if(!t)return;let i=t.reduce((e,t)=>e+t.likes,0);o({userRecipesQty:n||0,userFavoritesRecipesQty:r||0,userRecipesTotalLikes:i||0})};return(0,j.useEffect)(()=>{s()},[e]),(0,S.jsxs)(`div`,{children:[(0,S.jsx)(C,{name:n}),(0,S.jsx)(E,{userRecipesQty:a.userRecipesQty,userFavoritesRecipesQty:a.userFavoritesRecipesQty,userRecipesRating:a.userRecipesTotalLikes}),(0,S.jsx)(A,{name:n,email:t,registerDate:i}),(0,S.jsx)(L,{})]})};export{R as default};