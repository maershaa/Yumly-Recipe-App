import{D as e,E as t,K as n,O as r,Q as i,R as a,U as o,c as s,nt as c,q as l,r as u,t as d,tt as f,w as p}from"./index-CttNOMYp.js";var m=e=>e.trim().length>=3,h=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),g=e=>e.length>=6,_=(e,t)=>e===t,v=e=>{let t=m(e.userName),n=h(e.email),r=g(e.password),i=_(e.password,e.confirmPassword);return{isFormValid:t&&n&&r&&i,errors:{userName:t?``:`Name must be at least 3 characters long.`,email:n?``:`Enter your email in the format name@google.com`,password:r?``:`Password must be at least 6 characters long.`,confirmPassword:i?``:`Passwords are different`}}},y=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),b=e=>e.length>=6,x=e=>{let t=y(e.email),n=b(e.password);return{isFormValid:t&&n,errors:{email:t?``:`Enter your email in the format name@google.com`,password:n?``:`Password must be at least 6 characters long.`}}},S=c(f(),1),C={email:!1,password:!1},w=()=>{let n={email:``,password:``},[r,a]=(0,S.useState)(n),[s,c]=(0,S.useState)(C),l=u(),d=i(),{isFormValid:f,errors:p}=x(r),{email:m,password:h}=p,{email:g,password:_}=s;return{loginForm:r,isFormValid:f,showEmailError:m&&g,emailError:m,showPasswordError:h&&_,passwordError:h,handleFormChange:e=>{let{name:t,value:n}=e.target;a(e=>({...e,[t]:n}))},handleInputBlur:e=>{let{name:t}=e.target;c(e=>({...e,[t]:!0}))},handleSignIn:async i=>{if(i.preventDefault(),!f)return;let s={email:r.email.trim(),password:r.password};try{await l(e(s)).unwrap(),a(n),d(`/my-recipes`),t.success(`You are successfully logged in`)}catch(e){let n=o(e);console.error(`Login failed:`,n),n===`Email not confirmed`?t.error(`Please confirm your email before logging in.`):n===`Invalid login credentials`?t.error(`Invalid email or password.`):t.error(`Failed to log in. Please try again.`)}}}},T=l(),E=()=>{let{loginForm:e,isFormValid:t,showEmailError:n,emailError:r,showPasswordError:i,passwordError:a,handleFormChange:o,handleInputBlur:c,handleSignIn:l}=w();return(0,T.jsxs)(p,{title:`Sign in to Yumly`,handleSubmit:l,children:[(0,T.jsxs)(`label`,{children:[`Email`,(0,T.jsx)(`input`,{type:`email`,name:`email`,placeholder:`example@gmail.com`,onChange:o,onBlur:c,value:e.email,required:!0,className:n?`invalid`:``,autoComplete:`email`})]}),n&&(0,T.jsx)(s,{errorMessage:r}),(0,T.jsxs)(`label`,{children:[`Password`,(0,T.jsx)(`input`,{type:`password`,name:`password`,onChange:o,onBlur:c,value:e.password,required:!0,minLength:6,className:i?`invalid`:``,autoComplete:`current-password`})]}),i&&(0,T.jsx)(s,{errorMessage:a}),(0,T.jsx)(`button`,{type:`submit`,disabled:!t,children:`Sign in`}),(0,T.jsx)(d,{spanText:`New to Yumly?`,linkText:`Create an account`,to:`/auth/register`})]})},D={userName:!1,email:!1,password:!1,confirmPassword:!1},O=()=>{let e={userName:``,email:``,password:``,confirmPassword:``},[n,a]=(0,S.useState)(e),[s,c]=(0,S.useState)(D),{isFormValid:l,errors:d}=v(n),f=i(),p=u(),m=e=>{let{name:t,value:n}=e.target;a(e=>({...e,[t]:n}))},{userName:h,email:g,password:_,confirmPassword:y}=d,{userName:b,email:x,password:C,confirmPassword:w}=s;return{registrationForm:n,handleFormChange:m,showUserNameError:h&&b,userNameError:h,showEmailError:g&&x,emailError:g,showPasswordError:_&&C,passwordError:_,showConfirmPasswordError:y&&w,confirmPasswordError:y,canSubmit:l&&w,handleSubmit:async i=>{if(i.preventDefault(),!l)return;let s={userName:n.userName.trim(),email:n.email.trim(),password:n.password};try{await p(r(s)).unwrap(),a(e),f(`/auth/verify-email`)}catch(e){console.error(`Failed to register user:`,o(e)),t.error(`Failed to create your account. Please try again.`)}},handleInputBlur:e=>{let{name:t}=e.target;c(e=>({...e,[t]:!0}))}}},k=()=>{let{registrationForm:e,handleFormChange:t,showUserNameError:n,userNameError:r,showEmailError:i,emailError:a,showPasswordError:o,passwordError:c,showConfirmPasswordError:l,confirmPasswordError:u,canSubmit:f,handleSubmit:m,handleInputBlur:h}=O();return(0,T.jsxs)(p,{title:`Join Yumly & Start Cooking`,handleSubmit:m,children:[(0,T.jsxs)(`label`,{children:[`Login`,(0,T.jsx)(`input`,{type:`text`,name:`userName`,onChange:t,onBlur:h,value:e.userName,required:!0,className:n?`invalid`:``,autoComplete:`username`})]}),n&&(0,T.jsx)(s,{errorMessage:r}),(0,T.jsxs)(`label`,{children:[`Email`,(0,T.jsx)(`input`,{type:`email`,name:`email`,placeholder:`example@gmail.com`,onChange:t,onBlur:h,value:e.email,required:!0,className:i?`invalid`:``,autoComplete:`email`})]}),i&&(0,T.jsx)(s,{errorMessage:a}),(0,T.jsxs)(`label`,{children:[`Password`,(0,T.jsx)(`input`,{type:`password`,name:`password`,onChange:t,onBlur:h,value:e.password,required:!0,minLength:6,className:o?`invalid`:``,autoComplete:`new-password`})]}),o&&(0,T.jsx)(s,{errorMessage:c}),(0,T.jsxs)(`label`,{children:[`Confirm password`,(0,T.jsx)(`input`,{type:`password`,name:`confirmPassword`,onChange:t,onBlur:h,value:e.confirmPassword,required:!0,minLength:6,className:l?`invalid`:``,autoComplete:`new-password`})]}),l&&(0,T.jsx)(s,{errorMessage:u}),(0,T.jsx)(`button`,{type:`submit`,disabled:!f,children:`Create account`}),(0,T.jsx)(d,{spanText:`Already have an account?`,linkText:`Sign in`,to:`/auth/login`})]})},A=n.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;

  padding: 60px 20px;
  margin: 0 auto;
  text-align: center;
  width: 100%;
  max-width: 740px;

  h1 {
    margin: 0 0 8px;
    font-size: 2rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  div {
    background-color: ${({theme:e})=>e.colors.surface};

    width: 84px;
    height: 84px;
    border-radius: ${({theme:e})=>e.radii.rounded};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    border: 1px solid ${({theme:e})=>e.colors.border};

    svg {
      color: ${({theme:e})=>e.colors.accent};
      opacity: 0.6;
    }
  }

  p {
    margin: 0 0 8px;
    font-size: 1.5rem;
    line-height: 1.5;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  span {
    font-weight: 700;
  }
`;function j(e){return a({tag:`svg`,attr:{viewBox:`0 0 1024 1024`},child:[{tag:`path`,attr:{d:`M1023.31 473.296c-1.36-11.312-5.614-21.713-12.095-30.465h.16l-.88-.88c-3.28-4.32-7.12-8.128-11.408-11.504L581.807 27.04c-36.223-36.223-99.504-36.288-135.776 0L28.815 427.295c-9.024 8.4-28.88 31.09-28.88 53.345v479.52c0 35.184 28.816 64 64 64h896c35.183 0 64-28.816 64-64V481.904c.223-2.88-.065-5.76-.625-8.607zM269.794 726.335L63.938 915.902V544.718zm65.775 26.384c2.288-1.52 4.465-3.248 6.37-5.408.367-.416.623-.912.96-1.344l141.167-130c7.248-5.84 15.84-8.912 24.88-8.912 9.184 0 18.367 3.216 24.527 8l383.6 345.104H110.337zm421.889-22.161l202.48-179.696v361.84zm-653.68-287.729L491.279 72.285c6.064-6.032 14.097-9.376 22.625-9.376 8.56 0 16.592 3.344 22.656 9.376l361.376 344.352h-.975l54.896 55.792-242.304 215.04-135.248-121.664c-37.68-29.536-91.775-30.816-131.68 1.376L317.121 682.765 75.33 469.421l26.992-26.592h1.456z`},child:[]}]})(e)}var M=()=>(0,T.jsxs)(A,{children:[(0,T.jsx)(`div`,{children:(0,T.jsx)(j,{size:32})}),(0,T.jsx)(`h1`,{children:`Check your email`}),(0,T.jsx)(`p`,{children:`We've sent a confirmation email.`}),(0,T.jsxs)(`p`,{children:[`Open your inbox and`,(0,T.jsx)(`span`,{children:` click the verification link `}),`before signing in.`]}),(0,T.jsxs)(`p`,{children:[`If you don't see the email, check your `,(0,T.jsx)(`span`,{children:`Spam`}),` folder.`]}),(0,T.jsx)(d,{to:`/auth/login`,linkText:`Move to Sign In`})]});export{k as n,E as r,M as t};