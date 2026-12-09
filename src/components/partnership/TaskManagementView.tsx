'use client';

import React, { useState, useMemo } from 'react';
import {
  Plus,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Trash2,
  ClipboardList,
  Lock,
} from 'lucide-react';
import {
  PartnerTask,
  PartnershipState,
  TaskApprovalStatus,
  TaskCategory,
  TaskPriority,
  TaskStatus,
  UserRole,
} from '../../types/partnership';
import {
  PartnershipMetrics,
  TASK_CATEGORIES,
  getTodayIso,
  isTaskOverdue,
} from '../../lib/partnershipEngine';
import { getErpTheme } from '../erp/erpTheme';
import { SimpleModal } from './SimpleModal';

interface Props {
  state: PartnershipState;
  metrics: PartnershipMetrics;
  role: UserRole;
  isDark: boolean;
  onAddTask: (
    payload: Omit<
      PartnerTask,
      | 'id'
      | 'founderApproval'
      | 'missedDeadlineCount'
      | 'reopenedCount'
      | 'createdAt'
      | 'updatedAt'
    >
  ) => void;
  onUpdateProgress: (
    taskId: string,
    patch: { status: TaskStatus; completionNotes: string; evidence: string }
  ) => void;
  onReviewTask: (
    taskId: string,
    approval: TaskApprovalStatus,
    remarks?: string
  ) => void;
  onDeleteTask: (taskId: string) => void;
}

export const TaskManagementView: React.FC<Props> = ({
  state,
  metrics,
  role,
  isDark,
  onAddTask,
  onUpdateProgress,
  onReviewTask,
  onDeleteTask,
}) => {
  const t = getErpTheme(isDark);
  const todayIso = getTodayIso();

  const [createOpen, setCreateOpen] = useState(false);
  const [updateTarget, setUpdateTarget] = useState<PartnerTask | null>(null);
  const [viewFilter, setViewFilter] = useState<'active' | 'completed' | 'late' | 'all'>('active');
  const [catFilter, setCatFilter] = useState('all');

  // New Task Form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Sales');
  const [assignedTo, setAssignedTo] = useState<'Proposed Partner' | 'Founder & Partner'>(
    'Proposed Partner'
  );
  const [priority, setPriority] = useState<TaskPriority>('High');
  const [dueDate, setDueDate] = useState(todayIso);

  // Update Progress Modal State
  const [editStatus, setEditStatus] = useState<TaskStatus>('In Progress');
  const [editNotes, setEditNotes] = useState('');
  const [editEvidence, setEditEvidence] = useState('');

  const openUpdateModal = (task: PartnerTask) => {
    setUpdateTarget(task);
    setEditStatus(task.status);
    setEditNotes(task.completionNotes);
    setEditEvidence(task.evidence);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || role !== 'founder') return;
    onAddTask({
      title: title.trim(),
      description: description.trim(),
      category,
      assignedTo,
      priority,
      dueDate,
      status: 'Pending',
      completionNotes: '',
      evidence: '',
    });
    setTitle('');
    setDescription('');
    setCreateOpen(false);
  };

  const handleSaveProgress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateTarget) return;
    onUpdateProgress(updateTarget.id, {
      status: editStatus,
      completionNotes: editNotes.trim(),
      evidence: editEvidence.trim(),
    });
    setUpdateTarget(null);
  };

  const filteredTasks = useMemo(() => {
    return state.tasks.filter((task) => {
      if (catFilter !== 'all' && task.category !== catFilter) return false;
      const overdue = isTaskOverdue(task, todayIso);
      if (viewFilter === 'active') return task.status !== 'Completed' && task.status !== 'Rejected';
      if (viewFilter === 'completed') return task.status === 'Completed';
      if (viewFilter === 'late') return overdue || task.missedDeadlineCount > 0 || task.reopenedCount > 0;
      return true;
    });
  }, [state.tasks, viewFilter, catFilter, todayIso]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${t.card}`}>
        <div>
          <h2 className={`font-heading text-lg font-bold flex items-center gap-2 ${t.heading}`}>
            <ClipboardList className={`w-5 h-5 ${t.accentText}`} />
            Assigned Work & Deadlines
          </h2>
          <p className={`text-sm mt-1 ${t.muted}`}>
            {metrics.completedTasks} of {metrics.totalTasks} tasks done • {metrics.overdueTasks} overdue • {metrics.repeatedIncompleteCount} repeated incomplete
          </p>
        </div>

        {role === 'founder' && (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className={`px-5 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shrink-0 ${t.primaryBtn}`}
          >
            <Plus className="w-4 h-4" />
            <span>Assign New Task</span>
          </button>
        )}
      </div>

      {/* Simple Tabs + Category Dropdown */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'active', label: 'To Do / Active' },
              { id: 'late', label: `Late / Missed (${metrics.overdueTasks})` },
              { id: 'completed', label: `Completed (${metrics.completedTasks})` },
              { id: 'all', label: `All (${metrics.totalTasks})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                viewFilter === tab.id ? t.pillActive : t.pillInactive
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className={`px-3.5 py-2 rounded-xl text-xs ${t.input}`}
        >
          <option value="all">All Categories</option>
          {TASK_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Clean Task Cards */}
      <div className="space-y-3.5">
        {filteredTasks.length === 0 ? (
          <div className={`p-10 text-center ${t.card}`}>
            <p className={`text-sm ${t.muted}`}>No tasks in this list.</p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const overdue = isTaskOverdue(task, todayIso);
            const displayStatus = overdue ? 'Overdue' : task.status;
            const isLocked = task.founderApproval === 'approved' && role !== 'founder';

            return (
              <div key={task.id} className={`p-5 space-y-3 ${t.card}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${t.tagBadge}`}>
                        {task.category}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          displayStatus === 'Completed'
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : displayStatus === 'Overdue' || displayStatus === 'Rejected'
                            ? 'bg-rose-500/15 text-rose-500'
                            : displayStatus === 'In Progress'
                            ? 'bg-sky-500/15 text-sky-500'
                            : 'bg-amber-500/15 text-amber-500'
                        }`}
                      >
                        {displayStatus}
                      </span>
                      <span className={`text-xs flex items-center gap-1 ${overdue ? t.outcomeText : t.muted}`}>
                        <Clock className="w-3.5 h-3.5" /> Due {task.dueDate}
                      </span>
                    </div>

                    <h3 className={`font-heading text-base font-bold ${t.heading}`}>
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className={`text-sm ${t.muted}`}>{task.description}</p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {!isLocked ? (
                      <button
                        type="button"
                        onClick={() => openUpdateModal(task)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold ${t.pillInactive}`}
                      >
                        Update Status
                      </button>
                    ) : (
                      <span className={`text-xs flex items-center gap-1 ${t.incomeText}`}>
                        <Lock className="w-3.5 h-3.5" /> Approved
                      </span>
                    )}

                    {role === 'founder' && task.founderApproval !== 'approved' && (
                      <>
                        <button
                          type="button"
                          onClick={() => onReviewTask(task.id, 'approved')}
                          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onReviewTask(task.id, 'rejected', 'Needs rework / proper proof')
                          }
                          className="px-3 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </>
                    )}

                    {role === 'founder' && (
                      <button
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        title="Delete task"
                        className={`p-2 rounded-xl ${
                          isDark ? 'hover:bg-rose-500/20 text-rose-400' : 'hover:bg-rose-50 text-rose-600'
                        }`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress Notes / Warning Footer */}
                {(task.completionNotes || task.evidence || task.missedDeadlineCount > 0 || task.reopenedCount > 0) && (
                  <div className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${t.borderSubtle}`}>
                    <div className={t.muted}>
                      {task.completionNotes && (
                        <span>
                          <strong className={t.heading}>Update:</strong> {task.completionNotes}
                        </span>
                      )}
                      {task.evidence && <span className="ml-3">• Proof: {task.evidence}</span>}
                    </div>
                    {(task.missedDeadlineCount > 0 || task.reopenedCount > 0) && (
                      <span className="text-rose-500 font-semibold flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {task.missedDeadlineCount > 0 ? 'Missed deadline' : ''}
                        {task.reopenedCount > 0 ? ` • Reopened ${task.reopenedCount}x` : ''}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Assign New Task Modal (Founder) */}
      <SimpleModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Assign New Task"
        subtitle="Give clear instructions and a due date"
        isDark={isDark}
      >
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Task Name *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Visit 5 supermarkets in Kottakkal"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>

          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Details / Instructions</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What needs to be done and what proof is expected..."
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Area / Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
                className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                {TASK_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Due Date</label>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Urgent / Critical</option>
              </select>
            </div>
            <div>
              <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Assigned To</label>
              <select
                value={assignedTo}
                onChange={(e) =>
                  setAssignedTo(e.target.value as 'Proposed Partner' | 'Founder & Partner')
                }
                className={`w-full px-3 py-2.5 rounded-xl text-sm ${t.input}`}
              >
                <option value="Proposed Partner">Proposed Partner</option>
                <option value="Founder & Partner">Founder & Partner</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className={`px-4 py-2.5 rounded-xl text-sm ${t.pillInactive}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Assign Task
            </button>
          </div>
        </form>
      </SimpleModal>

      {/* Update Task Progress Modal */}
      <SimpleModal
        open={Boolean(updateTarget)}
        onClose={() => setUpdateTarget(null)}
        title={updateTarget ? updateTarget.title : 'Update Task'}
        subtitle="Mark progress and attach proof"
        isDark={isDark}
      >
        <form onSubmit={handleSaveProgress} className="space-y-4">
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Status</label>
            <select
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value as TaskStatus)}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>What was done?</label>
            <textarea
              rows={2}
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              placeholder="Write short completion notes..."
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>
          <div>
            <label className={`text-xs font-semibold block mb-1 ${t.muted}`}>Proof / Reference</label>
            <input
              type="text"
              value={editEvidence}
              onChange={(e) => setEditEvidence(e.target.value)}
              placeholder="e.g., Bill #, UPI ref, Delivery slip #"
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm ${t.input}`}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setUpdateTarget(null)}
              className={`px-4 py-2.5 rounded-xl text-sm ${t.pillInactive}`}
            >
              Cancel
            </button>
            <button type="submit" className={`px-6 py-2.5 rounded-xl text-sm ${t.primaryBtn}`}>
              Save Update
            </button>
          </div>
        </form>
      </SimpleModal>
    </div>
  );
};
