class ShiftAssignment < ApplicationRecord
  belongs_to :user
  belongs_to :shift

  STATUSES = %w[assigned declined completed].freeze

  validates :user_id, presence: true
  validates :shift_id, presence: true
  validates :status, inclusion: { in: STATUSES }
  validates :user_id, uniqueness: { scope: :shift_id, message: "already assigned to this shift" }
end
