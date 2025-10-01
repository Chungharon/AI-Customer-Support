import React, { Children } from 'react'
import Footer from './footer'

interface Props {
  children: React.ReactNode
}

export default function layout({children}: Props) {
  return (
    <div>
        {children}
        <Footer/>
    </div>
  )
}
