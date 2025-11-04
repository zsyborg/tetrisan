import React from 'react';
import propTypes from 'prop-types';

import Number from '../number';
import { i18n, lan } from '../../unit/const';

const DF = i18n.point[lan];
const ZDF = i18n.highestScore[lan];
const SLDF = i18n.lastRound[lan];

export default class Point extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      label: '',
      number: 0,
    };
  }
  componentDidMount() {
    this.onChange(this.props);
  }
  componentDidUpdate(prevProps) {
    if (prevProps.cur !== this.props.cur || prevProps.point !== this.props.point || prevProps.max !== this.props.max) {
      this.onChange(this.props);
    }
  }
  shouldComponentUpdate(nextProps, nextState) {
    const props = this.props;
    const state = this.state;
    return nextProps.cur !== props.cur || nextProps.point !== props.point || nextProps.max !== props.max || nextState.number !== state.number || nextState.label !== state.label;
  }
  onChange({ cur, point, max }) {
    clearInterval(Point.timeout);
    if (cur) { // 在游戏进行中
      this.setState({
        label: point >= max ? ZDF : DF,
        number: point,
      });
    } else { // 游戏未开始
      const toggle = () => { // 最高分与上轮得分交替出现
        this.setState({
          label: SLDF,
          number: point,
        });
        Point.timeout = setTimeout(() => {
          this.setState({
            label: ZDF,
            number: max,
          });
          Point.timeout = setTimeout(toggle, 3000);
        }, 3000);
      };

      if (point !== 0) { // 如果为上轮没玩, 也不用提示了
        toggle();
      } else {
        this.setState({
          label: ZDF,
          number: max,
        });
      }
    }
  }
  render() {
    return (
      <div>
        <p>{ this.state.label }</p>
        <Number number={this.state.number} />
      </div>
    );
  }
}

Point.statics = {
  timeout: null,
};

Point.propTypes = {
  cur: propTypes.bool,
  max: propTypes.number.isRequired,
  point: propTypes.number.isRequired,
};
