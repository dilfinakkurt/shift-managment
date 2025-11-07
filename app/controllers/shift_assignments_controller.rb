class ShiftAssignmentsController < ApplicationController
  before_action :authorized

  def index
    assignments = ShiftAssignment.includes(:user, :shift).all
    render json: assignments.as_json(only: [:id, :user_id, :shift_id, :status])
  end

  def create
    assignment = ShiftAssignment.new(assignment_params)
    if assignment.save
      render json: assignment, status: :created
    else
      render json: { errors: assignment.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    assignment = ShiftAssignment.find(params[:id])
    assignment.destroy
    head :no_content
  end

  private
  def assignment_params
    params.permit(:user_id, :shift_id, :status)
  end
end


