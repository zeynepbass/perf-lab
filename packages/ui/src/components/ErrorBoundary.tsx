import { Component, type ReactNode } from 'react';
import { Button } from './Button';
import { StateMessage } from './StateMessage';

type ErrorBoundaryProps = { children: ReactNode };
type ErrorBoundaryState = { failed: boolean };

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  private readonly retry = () => this.setState({ failed: false });

  override render() {
    if (!this.state.failed) return this.props.children;
    return (
      <StateMessage
        tone="error"
        title="Bu bölüm çalışırken durdu"
        description="Beklenmeyen bir hata oluştu. Yeniden denediğinde bölüm baştan kurulur."
        action={<Button onClick={this.retry}>Yeniden dene</Button>}
      />
    );
  }
}
