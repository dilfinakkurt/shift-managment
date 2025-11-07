class User < ApplicationRecord
  has_secure_password
  has_many :shift_assignments, dependent: :destroy
  has_many :shifts, through: :shift_assignments

  ROLES = %w[admin manager staff].freeze

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :role, inclusion: { in: ROLES }
end
