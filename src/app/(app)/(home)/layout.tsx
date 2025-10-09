import React, { Children } from 'react'
import Footer from './footer'
import Header from '../../components/Header'


interface Props {
  children: React.ReactNode
}

export default function layout({children}: Props) {
  return (
    <div>
      <Header/>
      {children}
      <Footer/>
    </div>
  )
}
