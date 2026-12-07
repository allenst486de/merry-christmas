// 장면 안 화면(벽걸이 화면·액자). 장면은 틀과 검은 화면만 그리고, 그 화면의 네 귀퉁이가 어디에 보이는지
// 바깥 틀(index.html)에 알린다. 바깥 틀은 그 자리에 유튜브 영상이나 곡 정보를 원근에 맞춰 겹친다.
//   tellTv(obj, w, camera): obj는 화면 가운데가 원점인 3D 물체(가로 w, 세로 w*9/16, 앞면이 +z). 매 프레임 부른다.
//   obj가 안 보이면(세로 화면) 화면이 없다고 알린다.
import * as THREE from 'three';
const V = new THREE.Vector3(); let last = '';
export const screenMesh = w => new THREE.Mesh(new THREE.PlaneGeometry(w, w * 9 / 16), new THREE.MeshBasicMaterial({color: 0x030303}));
export function tellTv(obj, w, camera) {
  let q = null, s = 'x';
  if (obj.visible) {
    obj.updateWorldMatrix(true, false); camera.updateMatrixWorld(); q = [];
    for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { V.set(sx * w / 2, sy * w * 9 / 32, 0).applyMatrix4(obj.matrixWorld).project(camera); q.push(+(V.x * .5 + .5).toFixed(5), +(.5 - V.y * .5).toFixed(5)); }
    s = q.join();
  }
  if (s !== last) { last = s; if (parent !== window) parent.postMessage({scene: 1, tv: q}, '*'); }
}
