import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  repli: (reessayer: () => void) => ReactNode
  signaler?: (erreur: unknown, info: ErrorInfo) => void
}

/** N'attrape ni les gestionnaires d'événements ni le code asynchrone. */
export class BarriereErreur extends Component<Props, { echec: boolean }> {
  state = { echec: false }

  static getDerivedStateFromError() {
    return { echec: true }
  }

  componentDidCatch(erreur: unknown, info: ErrorInfo) {
    this.props.signaler?.(erreur, info)
  }

  reessayer = () => this.setState({ echec: false })

  render() {
    return this.state.echec ? this.props.repli(this.reessayer) : this.props.children
  }
}
