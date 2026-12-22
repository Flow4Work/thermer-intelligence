import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={ title:'Thermer Intelligence',description:'Independent growth marketing portfolio for Thermer.',icons:{icon:'/brand/agent-mochi.webp'} };
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en" data-theme="light" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('thermer-theme')==='dark'?'dark':'light'}catch(e){}"}}/>{children}</body></html>;
}