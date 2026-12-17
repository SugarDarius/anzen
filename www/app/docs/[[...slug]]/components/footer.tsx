'use client'

import { siteConfig } from '~/config/site'

export function Footer() {
  return (
    <footer className='border-border container flex-none border-t pt-6'>
      <div className='flex w-full flex-col items-center justify-between gap-2 sm:flex-row'>
        <div className='flex items-center gap-2'>
          <span className='text-fd-muted-foreground text-sm'>
            &copy; 2026{' '}
            <a
              href={`${siteConfig.github.url}/blob/main/LICENSE`}
              rel='noreferrer'
              target='_blank'
              className='text-fd-foreground font-semibold underline underline-offset-2 transition-colors duration-150 ease-out'
            >
              MIT License
            </a>
          </span>
        </div>
        <p className='text-fd-muted-foreground text-sm'>
          Built with ❤️ by{' '}
          <a
            href='https://github.com/SugarDarius'
            className='text-fd-foreground underline-offset-4 hover:underline'
          >
            {siteConfig.creator}
          </a>
        </p>
      </div>
    </footer>
  )
}
