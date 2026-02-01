import {Types, Schema, model} from 'mongoose';

export interface IExercisesProgress {
  user: Types.ObjectId;
  date: Date;
  exercise: string;
  weight: number;
  repetitions: number;
  note: string;
}

export interface IExercisesProgressDocument
  extends IExercisesProgress, Document {
}

const ExercisesProgress = new Schema<IExercisesProgressDocument>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now(),
    required: [true, 'La fecha es obligatoria'],

  },
  exercise: {
    type: String,
    default: '',
    required: [true, 'El nombre del ejercicio es obligatorio']
  },
  weight: {
    type: Number,
    default: 0,
    required: [true, 'El peso es obligatorio']
  },
  repetitions: {
    type: Number,
    default: 0,
    required: [true, 'El número de repeticiones es Obligatorio'],
  },
  note: {
    type: String,
    default: '',
  }
});

ExercisesProgress.methods.toJSON = function () {
  const {_id, __v, ...exercises_prog} = this.toObject();
  return {
    uid: _id,
    ...exercises_prog,
  };
};

module.exports = model('ExercisesProgress', ExercisesProgress);
