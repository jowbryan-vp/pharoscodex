'use client'

import { useState } from 'react'

import { setAccountArchived } from '@/app/(product)/accounts/actions'

export function ArchiveAccountButton({
  accountId,
  archived,
}: {
  accountId: string
  archived: boolean
}) {
  const [pending, setPending] = useState(false)
  return (
    <form
      action={setAccountArchived}
      onSubmit={(event) => {
        const message = archived
          ? 'Restaurar esta conta?'
          : 'Arquivar esta conta? Ela sairá dos indicadores, mas continuará no histórico.'
        if (!window.confirm(message)) event.preventDefault()
        else setPending(true)
      }}
    >
      <input type="hidden" name="accountId" value={accountId} />
      <input type="hidden" name="archived" value={String(!archived)} />
      <button className="secondary-button" type="submit" disabled={pending}>
        {pending ? 'Aguarde…' : archived ? 'Restaurar conta' : 'Arquivar conta'}
      </button>
    </form>
  )
}
