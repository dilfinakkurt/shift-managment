class Shift < ApplicationRecord
  has_many :shift_assignments, dependent: :destroy
  has_many :users, through: :shift_assignments

  STATUSES = %w[draft published closed].freeze

  validates :title, presence: true
  validates :start_at, presence: true
  validates :end_at, presence: true
  validate :end_after_start
  validates :min_staff, numericality: { greater_than_or_equal_to: 0 }, allow_nil: true
  validates :max_staff, numericality: { greater_than_or_equal_to: :min_staff }, allow_nil: true
  validates :status, inclusion: { in: STATUSES }

  private
  def end_after_start
    return if start_at.blank? || end_at.blank?
    errors.add(:end_at, "must be after start_at") if end_at <= start_at
  end
end
