import{A as e,B as t,D as n,G as r,J as i,T as a,Y as o,c as s,et as c,i as l,it as u,k as d,o as f,r as p,rt as m,t as h}from"./index-Ya3e20UM.js";import{t as g}from"./api-CMCizThN.js";var _=e=>e.trim().length>=3,v=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),y=e=>e.length>=6,b=(e,t)=>e===t,x=e=>{let t=_(e.userName),n=v(e.email),r=y(e.password),i=b(e.password,e.confirmPassword);return{isFormValid:t&&n&&r&&i,errors:{userName:t?``:`Name must be at least 3 characters long.`,email:n?``:`Enter your email in the format name@google.com`,password:r?``:`Password must be at least 6 characters long.`,confirmPassword:i?``:`Passwords are different`}}},S=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),C=e=>e.length>=6,w=e=>{let t=S(e.email),n=C(e.password);return{isFormValid:t&&n,errors:{email:t?``:`Enter your email in the format name@google.com`,password:n?``:`Password must be at least 6 characters long.`}}},T=e=>e.length>=6,E=(e,t)=>e===t,D=e=>{let t=T(e.password),n=E(e.password,e.confirmPassword);return{isFormValid:t&&n,errors:{password:t?``:`Password must be at least 6 characters long.`,confirmPassword:n?``:`Passwords are different`}}},O={email:!1,password:!1},k=u(m(),1),A=()=>{let e={email:``,password:``},[t,i]=(0,k.useState)(e),[a,o]=(0,k.useState)(O),s=p(),l=c(),{isFormValid:u,errors:f}=w(t),{email:m,password:h}=f,{email:g,password:_}=a;return{loginForm:t,isFormValid:u,showEmailError:m&&g,emailError:m,showPasswordError:h&&_,passwordError:h,handleFormChange:e=>{let{name:t,value:n}=e.target;i(e=>({...e,[t]:n}))},handleInputBlur:e=>{let{name:t}=e.target;o(e=>({...e,[t]:!0}))},handleSignIn:async a=>{if(a.preventDefault(),!u)return;let o={email:t.email.trim(),password:t.password};try{await s(d(o)).unwrap(),i(e),l(`/my-recipes`),n.success(`You are successfully logged in`)}catch(e){let t=r(e);console.error(`Login failed:`,t),t===`Email not confirmed`?n.error(`Please confirm your email before logging in.`):t===`Invalid login credentials`?n.error(`Invalid email or password.`):n.error(`Failed to log in. Please try again.`)}}}},j=o(),M=()=>{let{loginForm:e,isFormValid:t,showEmailError:n,emailError:r,showPasswordError:i,passwordError:o,handleFormChange:c,handleInputBlur:l,handleSignIn:u}=A();return(0,j.jsxs)(a,{title:`Sign in to Yumly`,handleSubmit:u,children:[(0,j.jsxs)(`label`,{children:[`Email`,(0,j.jsx)(`input`,{type:`email`,name:`email`,placeholder:`example@gmail.com`,onChange:c,onBlur:l,value:e.email,required:!0,className:n?`invalid`:``,autoComplete:`email`})]}),n&&(0,j.jsx)(s,{errorMessage:r}),(0,j.jsxs)(`label`,{children:[`Password`,(0,j.jsx)(`input`,{type:`password`,name:`password`,onChange:c,onBlur:l,value:e.password,required:!0,minLength:6,className:i?`invalid`:``,autoComplete:`current-password`})]}),i&&(0,j.jsx)(s,{errorMessage:o}),(0,j.jsx)(`button`,{type:`submit`,disabled:!t,children:`Sign in`}),(0,j.jsx)(h,{spanText:`New to Yumly?`,linkText:`Create an account`,to:`/auth/register`}),(0,j.jsx)(h,{spanText:`Forgot your password?`,linkText:`Reset password`,to:`/auth/reset-password`})]})},N={userName:!1,email:!1,password:!1,confirmPassword:!1},P=()=>{let t={userName:``,email:``,password:``,confirmPassword:``},[i,a]=(0,k.useState)(t),[o,s]=(0,k.useState)(N),{isFormValid:l,errors:u}=x(i),d=c(),f=p(),m=e=>{let{name:t,value:n}=e.target;a(e=>({...e,[t]:n}))},{userName:h,email:g,password:_,confirmPassword:v}=u,{userName:y,email:b,password:S,confirmPassword:C}=o;return{registrationForm:i,handleFormChange:m,showUserNameError:h&&y,userNameError:h,showEmailError:g&&b,emailError:g,showPasswordError:_&&S,passwordError:_,showConfirmPasswordError:v&&C,confirmPasswordError:v,canSubmit:l&&C,handleSubmit:async o=>{if(o.preventDefault(),!l)return;let s={userName:i.userName.trim(),email:i.email.trim(),password:i.password};try{await f(e(s)).unwrap(),a(t),d(`/auth/verify-email`)}catch(e){console.error(`Failed to register user:`,r(e)),n.error(`Failed to create your account. Please try again.`)}},handleInputBlur:e=>{let{name:t}=e.target;s(e=>({...e,[t]:!0}))}}},F=()=>{let{registrationForm:e,handleFormChange:t,showUserNameError:n,userNameError:r,showEmailError:i,emailError:o,showPasswordError:c,passwordError:l,showConfirmPasswordError:u,confirmPasswordError:d,canSubmit:f,handleSubmit:p,handleInputBlur:m}=P();return(0,j.jsxs)(a,{title:`Join Yumly & Start Cooking`,handleSubmit:p,children:[(0,j.jsxs)(`label`,{children:[`Login`,(0,j.jsx)(`input`,{type:`text`,name:`userName`,onChange:t,onBlur:m,value:e.userName,required:!0,className:n?`invalid`:``,autoComplete:`username`})]}),n&&(0,j.jsx)(s,{errorMessage:r}),(0,j.jsxs)(`label`,{children:[`Email`,(0,j.jsx)(`input`,{type:`email`,name:`email`,placeholder:`example@gmail.com`,onChange:t,onBlur:m,value:e.email,required:!0,className:i?`invalid`:``,autoComplete:`email`})]}),i&&(0,j.jsx)(s,{errorMessage:o}),(0,j.jsxs)(`label`,{children:[`Password`,(0,j.jsx)(`input`,{type:`password`,name:`password`,onChange:t,onBlur:m,value:e.password,required:!0,minLength:6,className:c?`invalid`:``,autoComplete:`new-password`})]}),c&&(0,j.jsx)(s,{errorMessage:l}),(0,j.jsxs)(`label`,{children:[`Confirm password`,(0,j.jsx)(`input`,{type:`password`,name:`confirmPassword`,onChange:t,onBlur:m,value:e.confirmPassword,required:!0,minLength:6,className:u?`invalid`:``,autoComplete:`new-password`})]}),u&&(0,j.jsx)(s,{errorMessage:d}),(0,j.jsx)(`button`,{type:`submit`,disabled:!f,children:`Create account`}),(0,j.jsx)(h,{spanText:`Already have an account?`,linkText:`Sign in`,to:`/auth/login`})]})};function I(e){return t({tag:`svg`,attr:{viewBox:`0 0 1024 1024`},child:[{tag:`path`,attr:{d:`M1023.31 473.296c-1.36-11.312-5.614-21.713-12.095-30.465h.16l-.88-.88c-3.28-4.32-7.12-8.128-11.408-11.504L581.807 27.04c-36.223-36.223-99.504-36.288-135.776 0L28.815 427.295c-9.024 8.4-28.88 31.09-28.88 53.345v479.52c0 35.184 28.816 64 64 64h896c35.183 0 64-28.816 64-64V481.904c.223-2.88-.065-5.76-.625-8.607zM269.794 726.335L63.938 915.902V544.718zm65.775 26.384c2.288-1.52 4.465-3.248 6.37-5.408.367-.416.623-.912.96-1.344l141.167-130c7.248-5.84 15.84-8.912 24.88-8.912 9.184 0 18.367 3.216 24.527 8l383.6 345.104H110.337zm421.889-22.161l202.48-179.696v361.84zm-653.68-287.729L491.279 72.285c6.064-6.032 14.097-9.376 22.625-9.376 8.56 0 16.592 3.344 22.656 9.376l361.376 344.352h-.975l54.896 55.792-242.304 215.04-135.248-121.664c-37.68-29.536-91.775-30.816-131.68 1.376L317.121 682.765 75.33 469.421l26.992-26.592h1.456z`},child:[]}]})(e)}var L=i.div`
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

  @media (min-width: ${({theme:e})=>e.breakpoints.desktop}) {
    gap: 24px;
    max-width: 800px;
  }

  .icon-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 84px;
    height: 84px;
    margin-bottom: 8px;

    background-color: ${({theme:e})=>e.colors.surface};
    border: 1px solid ${({theme:e})=>e.colors.border};
    border-radius: ${({theme:e})=>e.radii.rounded};

    svg {
      color: ${({theme:e})=>e.colors.accent};
      opacity: 0.6;
    }
  }

  h1 {
    margin: 0 0 8px;
    font-size: 2rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.textPrimary};
  }

  h2 {
    max-width: 650px;

    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.5;

    color: ${({theme:e})=>e.colors.accent};
  }

  p {
    max-width: 620px;
    margin: 0;

    font-size: 1rem;
    line-height: 1.7;
    color: ${({theme:e})=>e.colors.textSecondary};
  }

  .spam-message {
    font-size: 0.9rem;

    span {
      font-weight: 700;
      color: ${({theme:e})=>e.colors.textPrimary};
    }
  }
`,R=({description:e,additionalText:t,to:n,linkText:r})=>(0,j.jsxs)(L,{children:[(0,j.jsx)(`div`,{className:`icon-wrapper`,children:(0,j.jsx)(I,{size:36,"aria-hidden":`true`})}),(0,j.jsx)(`h1`,{children:`Check your email`}),(0,j.jsx)(`h2`,{children:e}),t&&(0,j.jsx)(`p`,{children:t}),(0,j.jsxs)(`p`,{className:`spam-message`,children:[`If you don't see the email, check your `,(0,j.jsx)(`span`,{children:`Spam`}),` folder or try again later.`]}),(0,j.jsx)(h,{to:n,linkText:r})]}),z=()=>(0,j.jsx)(R,{description:"We`ve sent a confirmation email.",additionalText:`Open your inbox and click the verification link before signing in.`,to:`/auth/login`,linkText:`Move to Sign In`}),B=()=>(0,j.jsx)(R,{description:`If an account exists for this email, we have already sent a password reset email.`,additionalText:`Open your inbox and follow the instructions to reset your password.`,to:`/auth/login`,linkText:`Back to Sign In`}),V={password:!1,confirmPassword:!1},H=()=>{let{name:e}=l(f),[t,i]=(0,k.useState)({password:``,confirmPassword:``}),[a,o]=(0,k.useState)(V),{isFormValid:s,errors:u}=D(t),d=c(),p=e=>{let{name:t,value:n}=e.target;i(e=>({...e,[t]:n}))},{password:m,confirmPassword:h}=u,{password:_,confirmPassword:v}=a;return{updatePasswordForm:t,handleFormChange:p,showPasswordError:m&&_,passwordError:m,showConfirmPasswordError:h&&v,confirmPasswordError:h,isFormValid:s,handleChangePassword:async i=>{if(i.preventDefault(),s)try{await g(t.password),n.success(`Password successfully updated!`),d(`/${e}`)}catch(e){let t=r(e);console.error(`Failed to update password:`,t),n.error(t||`Failed to update password. Please try again.`)}},handleInputBlur:e=>{let{name:t}=e.target;o(e=>({...e,[t]:!0}))}}},U=()=>{let{updatePasswordForm:e,handleFormChange:t,showPasswordError:n,passwordError:r,showConfirmPasswordError:i,confirmPasswordError:o,isFormValid:c,handleChangePassword:l,handleInputBlur:u}=H();return(0,j.jsxs)(a,{title:`Set a new password`,handleSubmit:l,children:[(0,j.jsx)(`p`,{children:`Create a new, strong password that you don’t use for other websites`}),(0,j.jsxs)(`label`,{children:[`Password`,(0,j.jsx)(`input`,{type:`password`,name:`password`,onChange:t,onBlur:u,value:e.password,required:!0,minLength:6,className:n?`invalid`:``,autoComplete:`new-password`})]}),n&&(0,j.jsx)(s,{errorMessage:r}),(0,j.jsxs)(`label`,{children:[`Confirm password`,(0,j.jsx)(`input`,{type:`password`,name:`confirmPassword`,onChange:t,onBlur:u,value:e.confirmPassword,required:!0,minLength:6,className:i?`invalid`:``,autoComplete:`new-password`})]}),i&&(0,j.jsx)(s,{errorMessage:o}),(0,j.jsxs)(`button`,{type:`submit`,disabled:!c,children:[`Update password`,` `]}),(0,j.jsx)(h,{spanText:`New to Yumly?`,linkText:`Create an account`,to:`/auth/register`}),(0,j.jsx)(h,{spanText:`Remember password?`,linkText:`Sign in`,to:`/auth/login`})]})};export{M as a,F as i,B as n,z as r,U as t};