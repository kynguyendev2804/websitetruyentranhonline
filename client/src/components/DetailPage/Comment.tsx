"use client"
import React from 'react'
import TitleIcon from '../share/TitleIcon';
import { DiscussionEmbed } from 'disqus-react';

const Comment = ({ data }: { data: { slug: string, name: string } }) => {
    const pageUrl = typeof window != "undefined" ? window.location.href : ""
    const config = {
        url: pageUrl,
        identifier: data.slug,
        title: data.name,
    }
    return (
        <div className=' mb-[35px]  '>
            <TitleIcon title={"MANGA DISCUSSION"} />
            <DiscussionEmbed
                shortname='localhost-vhtwrvol2f'
                config={config}
            />
        </div>
    )
}

export default Comment