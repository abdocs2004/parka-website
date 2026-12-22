import './globals.css';
export const metadata={title:'PARKA Bakehouse | Roll in dough with us',description:'Bakehouse and café in Aljada, Sharjah and Nad Al Sheba, Dubai.',icons:{icon:'/img/logo.jpg'}};
export const viewport={width:'device-width',initialScale:1};
export default function Layout({children}){return <html lang="en" dir="ltr" suppressHydrationWarning><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600&family=Fredoka:wght@600&family=Lalezar&family=Tajawal:wght@400;700&display=swap"/></head><body>{children}</body></html>}
