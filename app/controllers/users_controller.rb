class UsersController < ApplicationController
  before_action :authorized

  def index
    render json: User.select(:id, :name, :email, :role, :created_at, :updated_at)
  end

  def show
    user = User.find(params[:id])
    render json: user.as_json(only: [:id, :name, :email, :role], include: {
      shift_assignments: { only: [:id, :shift_id, :status] }
    })
  end
end


