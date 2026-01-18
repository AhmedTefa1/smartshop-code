import React from 'react'
import { Helmet } from 'react-helmet'

export default function Notfound() {
  return (
    <>
    <Helmet>
        <title>404</title>
        <meta
          name="description"
          content="Browse all available products in our store"
        />
        <favicon link={<link rel="icon" href="/favicon.ico" />} />
      </Helmet>
    <div>Notfound</div>
    </>
  )
}
