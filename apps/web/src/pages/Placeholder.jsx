import EmptyState from '../components/ui/EmptyState.jsx';

// Pantalla provisional para módulos aún sin implementar. Indica qué tareas del backlog cubren.
export default function Placeholder({ title, tasks }) {
  return (
    <EmptyState title={title}>Pendiente de implementar. Tareas del backlog: {tasks}.</EmptyState>
  );
}
