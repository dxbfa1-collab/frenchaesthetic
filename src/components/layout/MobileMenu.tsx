'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type ReactNode, useEffect, useRef } from 'react'

import { CloseIcon, MenuIcon } from '@/components/icons'
import type { NavItem } from '@/lib/nav'

type Props = {
  /** "Clinic" or "Academy", used in the accessible names. */
  label: string
  items: NavItem[]
  moreItems?: NavItem[]
  logo: ReactNode
  /** Contact block under the links (rendered on the server). */
  children?: ReactNode
}

/** Full-screen menu below the xl breakpoint. A native <dialog> gives focus trapping and Esc to close. */
export function MobileMenu({ label, items, moreItems = [], logo, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    dialog.current?.close()
  }, [pathname])

  const close = () => dialog.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={`Open the ${label.toLowerCase()} menu`}
        className="inline-flex size-11 items-center justify-center text-heading xl:hidden"
      >
        <MenuIcon size={26} />
      </button>
      <dialog
        ref={dialog}
        aria-label={`${label} menu`}
        className="menu-sheet fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-bg p-0"
      >
        <div className="tone-dark flex h-[4.5rem] items-center justify-between gap-4 border-b border-hairline bg-bg px-4 sm:px-6">
          {logo}
          <button
            type="button"
            onClick={close}
            aria-label="Close the menu"
            className="inline-flex size-11 items-center justify-center text-heading"
          >
            <CloseIcon size={26} />
          </button>
        </div>
        <nav aria-label={label} className="px-4 pb-4 pt-3 sm:px-6">
          <ul className="divide-y divide-hairline">
            {items.map((item) =>
              item.menu?.mobile ? (
                <li key={item.href}>
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-lg font-bold text-heading [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                        className="text-accent transition-transform group-open:rotate-180"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </summary>
                    <div className="pb-4">
                      {item.menu.columns.map((column, ci) => (
                        <div key={column.heading ?? ci} className="mt-3 first:mt-0">
                          {column.heading && column.href && (
                            <Link
                              href={column.href}
                              onClick={close}
                              className="label block py-1.5 text-accent"
                            >
                              {column.heading}
                            </Link>
                          )}
                          <ul>
                            {column.items.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={close}
                                  className="block py-1.5 pl-3 text-base font-semibold text-fg"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {item.menu.footer && (
                        <Link
                          href={item.menu.footer.href}
                          onClick={close}
                          className="mt-3 block py-1.5 font-bold text-accent"
                        >
                          {item.menu.footer.label} →
                        </Link>
                      )}
                    </div>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="block py-3.5 text-lg font-bold text-heading"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          {moreItems.length > 0 && (
            <ul className="mt-2 border-t border-hairline pt-3">
              {moreItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="block py-2 text-base font-semibold text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
        {children && (
          <div className="border-t border-hairline px-4 pb-8 pt-5 sm:px-6">{children}</div>
        )}
      </dialog>
    </>
  )
}
