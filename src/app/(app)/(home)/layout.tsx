import React, { Children } from 'react'
import Footer from './footer'
import Header from '../../components/Header'
import { TRPCReactProvider } from '@/trpc/client'



interface Props {
  children: React.ReactNode
}

export default function layout({children}: Props) {
  return (
    <div>
      <TRPCReactProvider>
        <Header/>
        {children}
        <Footer/>
      </TRPCReactProvider>
    </div>
  )
}
