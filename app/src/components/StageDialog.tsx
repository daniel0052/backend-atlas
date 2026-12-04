import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import type { Stage } from '../domain/serpentine'
import { Button } from './ui'

/**
 * A etapa abre num modal (<dialog> nativo): o navegador prende o foco e deixa o fundo inerte.
 * O fechamento (Fechar, Esc ou clique fora) passa sempre por `close`, que avisa o React na hora:
 * nem todo navegador dispara o evento `close` quando o Esc fecha o diálogo.
 */
export function StageDialog({
  label,
  prev,
  next,
  onNavigate,
  onClose,
  children,
}: {
  label: string
  prev: Stage | null
  next: Stage | null
  onNavigate: (key: string) => void
  onClose: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const onCloseRef = useRef(onClose)
  const finished = useRef(false)
  const pressedOnBackdrop = useRef(false)
  // Quem abriu o modal, lido antes de o foco entrar nele, para o foco voltar ao fechar.
  const [opener] = useState(() => {
    const active = document.activeElement
    return active instanceof HTMLElement || active instanceof SVGElement ? active : null
  })

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  function finish() {
    if (finished.current) return
    finished.current = true
    onCloseRef.current()
    try {
      if (opener?.isConnected) opener.focus()
    } catch {
      // o ponto que abriu o modal saiu da página
    }
  }

  function close() {
    const dialog = ref.current
    if (dialog?.open) {
      if (typeof dialog.close === 'function') dialog.close()
      else dialog.removeAttribute('open')
    }
    finish()
  }

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    // Outros caminhos de fechamento do navegador também passam por aqui.
    const onCancel = (event: Event) => {
      event.preventDefault()
      close()
    }
    dialog.addEventListener('cancel', onCancel)
    dialog.addEventListener('close', finish)
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal()
      else dialog.setAttribute('open', '') // ambiente de teste, sem <dialog> nativo
      // O foco começa no "Fechar", e não no primeiro botão de navegação.
      dialog.querySelector<HTMLButtonElement>('[data-dialog-close]')?.focus()
    }
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      dialog.removeEventListener('close', finish)
    }
    // Abre uma vez ao montar; `close` e `finish` só usam refs e o `opener`, que não mudam.
  }, [])

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
    }
  }

  // Clicar fora do conteúdo fecha; arrastar uma seleção de dentro para fora, não.
  function onMouseDown(event: MouseEvent<HTMLDialogElement>) {
    pressedOnBackdrop.current = event.target === event.currentTarget
  }
  function onClick(event: MouseEvent<HTMLDialogElement>) {
    if (pressedOnBackdrop.current && event.target === event.currentTarget) close()
    pressedOnBackdrop.current = false
  }

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onKeyDown={onKeyDown}
      onMouseDown={onMouseDown}
      onClick={onClick}
      className="atlas-dialog m-auto max-h-[calc(100dvh-32px)] w-[min(1000px,calc(100vw-24px))] overflow-y-auto rounded-card border border-border bg-bg p-0 text-text backdrop:bg-bg/70 backdrop:backdrop-blur-[3px]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-border bg-bg/90 px-3 py-2 backdrop-blur sm:px-4">
        <div className="flex min-w-0 gap-1">
          {prev ? (
            <Button variant="ghost" className="min-w-0 px-2" aria-label={`Etapa anterior: ${prev.name}`} onClick={() => onNavigate(prev.key)}>
              <span aria-hidden="true">‹</span>
              <span className="truncate">{prev.code ?? prev.name}</span>
            </Button>
          ) : null}
          {next ? (
            <Button variant="ghost" className="min-w-0 px-2" aria-label={`Próxima etapa: ${next.name}`} onClick={() => onNavigate(next.key)}>
              <span className="truncate">{next.code ?? next.name}</span>
              <span aria-hidden="true">›</span>
            </Button>
          ) : null}
        </div>
        <Button variant="secondary" data-dialog-close="" onClick={close}>
          Fechar
        </Button>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </dialog>
  )
}
